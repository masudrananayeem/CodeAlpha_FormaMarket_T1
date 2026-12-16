import Product from '../models/Product.js';

export async function getProducts(req, res) {
  const { category, search, featured, sort = 'newest', limit = 24, page = 1 } = req.query;
  const filter = {};
  if (category && category !== 'All') filter.category = category;
  if (featured === 'true') filter.featured = true;
  const artist = String(req.query.artist || '').trim();
  const searchText = String(search || '').trim();
  if (artist) filter.artist = artist;
  if (searchText) filter.$text = { $search: searchText };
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


export async function getArtists(_req, res) {
  const artists = await Product.aggregate([
    { $group: { _id: { $ifNull: ['$artist', 'FORMA Studio'] }, pieces: { $sum: 1 }, cover: { $first: '$image' } } },
    { $sort: { _id: 1 } }
  ]);
  res.json({ artists: artists.map((item) => ({ name: item._id, pieces: item.pieces, cover: item.cover })) });
}


export async function getCategories(_req, res) {
  const categories = await Product.distinct('category');
  res.json({ categories: categories.filter(Boolean).sort((a, b) => a.localeCompare(b)) });
}
