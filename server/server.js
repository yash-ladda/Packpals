import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Contact from './models/Contact.js';
import Subscriber from './models/Subscriber.js';
import Post from './models/Post.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || true }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));

const asyncHandler = fn => (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next);

app.get('/api/health', (req,res) => res.json({ status: 'ok', service: 'Packpals API' }));

app.post('/api/contact', asyncHandler(async (req,res) => {
  const { name, email, phone='', subject='', message } = req.body;
  if (!name?.trim() || !email?.trim() || !message?.trim()) return res.status(400).json({ message: 'Name, email and message are required.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
  const enquiry = await Contact.create({ name: name.trim(), email: email.toLowerCase().trim(), phone, subject, message: message.trim() });
  res.status(201).json({ message: 'Enquiry received successfully.', id: enquiry._id });
}));

app.post('/api/newsletter', asyncHandler(async (req,res) => {
  const email = req.body.email?.toLowerCase().trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
  await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
  res.status(201).json({ message: 'Subscription successful.' });
}));

app.get('/api/posts', asyncHandler(async (req,res) => {
  const posts = await Post.find({ published: true }).sort({ createdAt: -1 }).limit(50).lean();
  res.json(posts);
}));

app.get('/api/posts/:slug', asyncHandler(async (req,res) => {
  const post = await Post.findOne({ slug: req.params.slug, published: true }).lean();
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  res.json(post);
}));

// Production build is served by Express after running `npm run build`.
const clientDist = path.resolve(__dirname, '../dist');
app.use(express.static(clientDist));
app.get('*', (req,res,next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(clientDist, 'index.html'), err => { if (err) next(); });
});

app.use((err,req,res,next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error.' });
});

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection failed:', err.message));
} else {
  console.warn('MONGODB_URI is not configured. API writes require MongoDB.');
}
app.listen(PORT, () => console.log(`Packpals server listening on ${PORT}`));
