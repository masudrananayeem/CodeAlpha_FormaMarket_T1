import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import Review from '../models/Review.js';
import NewsletterSubscriber from '../models/NewsletterSubscriber.js';

function paginationFrom(query) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(query.limit, 10) || 10));
  return { page, limit, skip: (page - 1) * limit };
}
function escapeRegex(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

export async function dashboard(_req, res) {
  const [products, orders, customers, revenue, recentOrders, lowStock, pendingReviews, subscribers] = await Promise.all([
    Product.countDocuments(), Order.countDocuments(), User.countDocuments({ role: 'customer' }),
    Order.aggregate([{ $match: { status: { $ne: 'cancelled' } } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
    Order.find().sort({ createdAt: -1 }).limit(8).select('items total status createdAt shippingAddress.fullName').populate('user', 'name email'),
    Product.find({ stock: { $lte: 5 } }).sort({ stock: 1 }).limit(8).select('name stock image'),
    Review.countDocuments({ status: 'pending' }), NewsletterSubscriber.countDocuments({ status: 'subscribed' })
  ]);
  res.json({ stats: { products, orders, customers, revenue: revenue[0]?.total || 0, pendingReviews, subscribers }, recentOrders, lowStock });
}

export async function allProducts(req, res) {
  const { page, limit, skip } = paginationFrom(req.query);
  const search = String(req.query.search || '').trim();
  const filter = search ? { $or: [ { name: { $regex: escapeRegex(search), $options: 'i' } }, { category: { $regex: escapeRegex(search), $options: 'i' } }, { artist: { $regex: escapeRegex(search), $options: 'i' } } ] } : {};
  const [items, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit).lean(),
    Product.countDocuments(filter)
  ]);
  res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

export async function allOrders(req, res) {
  const { page, limit, skip } = paginationFrom(req.query);
  const filter = {};
  const status = String(req.query.status || '').trim();
  if (status && ['placed', 'processing', 'shipped', 'delivered', 'cancelled'].includes(status)) filter.status = status;
  const search = String(req.query.search || '').trim();
  if (search) {
    const regex = new RegExp(escapeRegex(search), 'i');
    const matchingUsers = await User.find({ $or: [{ email: regex }, { name: regex }] }).select('_id').lean();
    const or = [{ 'shippingAddress.fullName': regex }, { 'shippingAddress.phone': regex }];
    if (matchingUsers.length) or.push({ user: { $in: matchingUsers.map((u) => u._id) } });
    if (/^[a-f0-9]{24}$/i.test(search)) or.push({ _id: search });
    filter.$or = or;
  }
  const [items, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit).populate('user', 'name email').lean(),
    Order.countDocuments(filter)
  ]);
  res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

export async function updateOrderStatus(req, res) {
  const allowed = ['placed', 'processing', 'shipped', 'delivered', 'cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status.' });
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found.' });
  if (order.status === 'cancelled' && req.body.status !== 'cancelled') return res.status(409).json({ message: 'Cancelled orders cannot be reopened.' });
  if (req.body.status === 'cancelled' && order.status !== 'cancelled') {
    for (const item of order.items) await Product.updateOne({ _id: item.product }, { $inc: { stock: item.quantity } });
  }
  order.status = req.body.status;
  await order.save();
  res.json({ order, message: 'Order status updated.' });
}

export async function allCustomers(req, res) {
  const { page, limit, skip } = paginationFrom(req.query);
  const search = String(req.query.search || '').trim();
  const filter = { role: 'customer' };
  if (search) { const regex = new RegExp(escapeRegex(search), 'i'); filter.$or = [{ name: regex }, { email: regex }]; }
  const [users, total] = await Promise.all([
    User.find(filter).select('name email role isActive createdAt').sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit).lean(),
    User.countDocuments(filter)
  ]);
  const items = users.map((user) => ({ id: String(user._id), name: user.name, email: user.email, role: user.role, isActive: user.isActive !== false, createdAt: user.createdAt }));
  res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

export async function updateCustomerStatus(req, res) {
  if (typeof req.body.isActive !== 'boolean') return res.status(400).json({ message: 'isActive must be a boolean.' });
  const customer = await User.findOne({ _id: req.params.id, role: 'customer' });
  if (!customer) return res.status(404).json({ message: 'Customer not found.' });
  customer.isActive = req.body.isActive;
  await customer.save();
  res.json({ user: { id: String(customer._id), name: customer.name, email: customer.email, role: customer.role, isActive: customer.isActive } });
}


export async function allReviews(req, res) {
  const { page, limit, skip } = paginationFrom(req.query);
  const status = String(req.query.status || '').trim();
  const filter = status && ['pending', 'approved', 'rejected'].includes(status) ? { status } : {};
  const [items, total] = await Promise.all([
    Review.find(filter).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit).populate('user', 'name email').populate('product', 'name image slug').lean(),
    Review.countDocuments(filter)
  ]);
  res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

export async function moderateReview(req, res) {
  const { status } = req.body;
  if (!['approved', 'rejected', 'pending'].includes(status)) return res.status(400).json({ message: 'Invalid review status.' });
  const review = await Review.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
  if (!review) return res.status(404).json({ message: 'Review not found.' });
  res.json({ review, message: `Review ${status}.` });
}

export async function allSubscribers(req, res) {
  const { page, limit, skip } = paginationFrom(req.query);
  const [items, total] = await Promise.all([
    NewsletterSubscriber.find({ status: 'subscribed' }).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit).lean(),
    NewsletterSubscriber.countDocuments({ status: 'subscribed' })
  ]);
  res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}


export async function removeSubscriber(req, res) {
  const subscriber = await NewsletterSubscriber.findByIdAndDelete(req.params.id);
  if (!subscriber) return res.status(404).json({ message: 'Subscriber not found.' });
  res.json({ message: 'Subscriber removed from the audience.' });
}
