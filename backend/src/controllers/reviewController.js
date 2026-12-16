import Review from '../models/Review.js';
import Product from '../models/Product.js';

export async function getProductReviews(req, res) {
  const product = await Product.findById(req.params.productId).select('_id');
  if (!product) return res.status(404).json({ message: 'Product not found.' });
  const [reviews, summary] = await Promise.all([
    Review.find({ product: product._id, status: 'approved' }).sort({ createdAt: -1 }).limit(50).populate('user', 'name').lean(),
    Review.aggregate([{ $match: { product: product._id, status: 'approved' } }, { $group: { _id: null, average: { $avg: '$rating' }, count: { $sum: 1 } } }])
  ]);
  res.json({ reviews, summary: { average: Number((summary[0]?.average || 0).toFixed(1)), count: summary[0]?.count || 0 } });
}

export async function createReview(req, res) {
  const { productId, rating, title, comment } = req.body;
  if (!productId || !Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5 || !title?.trim() || !comment?.trim()) {
    return res.status(400).json({ message: 'Product, a 1–5 rating, title and comment are required.' });
  }
  const product = await Product.findById(productId).select('_id');
  if (!product) return res.status(404).json({ message: 'Product not found.' });
  const review = await Review.create({ product: product._id, user: req.user._id, rating: Number(rating), title: title.trim(), comment: comment.trim() });
  res.status(201).json({ review, message: 'Your review has been submitted for moderation.' });
}
