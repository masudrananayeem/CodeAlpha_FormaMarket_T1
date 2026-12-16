import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  category: { type: String, required: true, enum: ['Art & Prints', 'Apparel', 'Objects', 'Accessories'] },
  price: { type: Number, required: true, min: 0 },
  compareAtPrice: { type: Number, min: 0 },
  image: { type: String, required: true },
  images: [{ type: String }],
  stock: { type: Number, default: 0, min: 0 },
  featured: { type: Boolean, default: false },
  artist: { type: String, default: 'FORMA Studio' },
  edition: { type: String, default: 'Open edition' },
  tags: [{ type: String }]
}, { timestamps: true });
productSchema.index({ name: 'text', description: 'text', tags: 'text', artist: 'text', category: 'text' });
productSchema.index({ createdAt: -1, _id: -1 });
export default mongoose.model('Product', productSchema);
