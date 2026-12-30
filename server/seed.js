import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Post from './models/Post.js';
import { fileURLToPath } from 'url';
import path from 'path';
dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env') });
await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/packpals');
const sample = [
  { title:'The Health Appeal of More Sustainable Yogurt Packaging', slug:'sustainable-yogurt-packaging', category:'Insight', excerpt:'A look at evolving expectations around product protection and responsible packaging.', published:true },
  { title:'The Future of Coffee and More Sustainable Coffee Packaging', slug:'sustainable-coffee-packaging', category:'Trends', excerpt:'How coffee brands can bring freshness, convenience and design together.', published:true },
  { title:'Four reasons why you should choose second skin packaging', slug:'second-skin-packaging', category:'Insight', excerpt:'Explore the benefits of modern packaging formats.', published:true },
  { title:'Delivering on the paper-based trend for confectionery', slug:'paper-based-confectionery', category:'Innovation', excerpt:'Paper-based options are reshaping packaging conversations.', published:true }
];
for (const post of sample) await Post.updateOne({ slug:post.slug }, { $setOnInsert:post }, { upsert:true });
console.log('Sample blog posts added.');
await mongoose.disconnect();
