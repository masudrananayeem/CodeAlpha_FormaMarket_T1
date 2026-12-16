import Product from '../models/Product.js';

export async function getProducts(req, res) {
  const { category, search, featured, sort = 'newest', limit = 24, page = 1 } = req.query;
  const filter = {};
  if (category && category !== 'All') filter.category = category;
  if (featured === 'true') filter.featured = true;
  if (search?.trim()) filter.$text = { $search: search.trim() };
  const sortMap = { newest: { createdAt: -1 }, 'price-low': { price: 1 }, 'price-high': { price: -1 }, name: { name: 1 } };
  const safeLimit = Math.min(Math.max(Number.parseInt(limit, 10) || 24, 1), 60);
  const safePage = Math.max(Number.parseInt(page, 10) || 1, 1);
  const [products, total] = await Promise.all([
    Product.find(filter).sort({ ...(sortMap[sort] || sortMap.newest), _id: -1 }).skip((safePage - 1) * safeLimit).limit(safeLimit),
    Product.countDocuments(filter)
  ]);
  res.json({ products, pagination: { page: safePage, limit: safeLimit, total, pages: Math.ceil(total / safeLimit) } });
}
export async function getProduct(req, res) {
  const product = await Product.findOne({ slug: req.params.slug });
  if (!product) return res.status(404).json({ message: 'Artwork not found.' });
  res.json({ product });
}
export async function createProduct(req, res) {
  const product = await Product.create(req.body);
  res.status(201).json({ product });
}
export async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) return res.status(404).json({ message: 'Product not found.' });
  res.json({ product });
}
export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found.' });
  res.json({ message: 'Product removed.' });
}
