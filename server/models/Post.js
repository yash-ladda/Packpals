import mongoose from 'mongoose';
const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  excerpt: { type: String, default: '' },
  body: { type: String, default: '' },
  image: { type: String, default: '' },
  category: { type: String, default: 'Insight' },
  published: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model('Post', postSchema);
