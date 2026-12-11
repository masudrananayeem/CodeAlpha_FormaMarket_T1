import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

export async function dashboard(req, res) {
  const [products, orders, customers, revenue, recentOrders, lowStock] = await Promise.all([
    Product.countDocuments(), Order.countDocuments(), User.countDocuments({ role: 'customer' }),
    Order.aggregate([{ $match: { status: { $ne: 'cancelled' } } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
    Order.find().sort({ createdAt: -1 }).limit(8).select('items total status createdAt shippingAddress.fullName'),
    Product.find({ stock: { $lte: 5 } }).sort({ stock: 1 }).limit(8).select('name stock image')
  ]);
  res.json({ stats: { products, orders, customers, revenue: revenue[0]?.total || 0 }, recentOrders, lowStock });
}
export async function allOrders(req, res) {
  const orders = await Order.find().sort({ createdAt: -1 }).limit(100).populate('user', 'name email');
  res.json({ orders });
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
