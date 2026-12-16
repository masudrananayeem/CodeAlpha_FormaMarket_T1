import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

export async function createOrder(req, res) {
  const { items, shippingAddress } = req.body;
  const required = ['fullName', 'phone', 'address', 'city'];
  if (!Array.isArray(items) || !items.length || !shippingAddress || required.some((key) => typeof shippingAddress[key] !== 'string' || !shippingAddress[key].trim())) {
    return res.status(400).json({ message: 'Add at least one item and complete all required shipping details.' });
  }
  const normalized = [];
  let subtotal = 0;
  for (const item of items) {
    if (!mongoose.isValidObjectId(item.productId)) return res.status(400).json({ message: 'An item in your cart is invalid.' });
    const quantity = Math.floor(Number(item.quantity));
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > 20) return res.status(400).json({ message: 'Invalid item quantity.' });
    const product = await Product.findById(item.productId);
    if (!product) return res.status(404).json({ message: 'A product in your cart is no longer available.' });
    if (product.stock < quantity) return res.status(409).json({ message: `${product.name} has only ${product.stock} item(s) available.` });
    normalized.push({ product, quantity });
    subtotal += product.price * quantity;
  }
  const decremented = [];
  try {
    for (const { product, quantity } of normalized) {
      const updated = await Product.findOneAndUpdate({ _id: product._id, stock: { $gte: quantity } }, { $inc: { stock: -quantity } }, { new: true });
      if (!updated) {
        const stockError = new Error(`${product.name} stock changed. Please review your cart.`);
        stockError.status = 409;
        throw stockError;
      }
      decremented.push({ productId: product._id, quantity });
    }
    const shipping = subtotal >= 5000 ? 0 : 150;
    const order = await Order.create({
      user: req.user._id,
      items: normalized.map(({ product, quantity }) => ({ product: product._id, name: product.name, image: product.image, price: product.price, quantity })),
      shippingAddress, subtotal, shipping, total: subtotal + shipping, paymentMethod: 'cash_on_delivery'
    });
    res.status(201).json({ order, message: 'Your order has been placed successfully.' });
  } catch (error) {
    await Promise.all(decremented.map(({ productId, quantity }) => Product.updateOne({ _id: productId }, { $inc: { stock: quantity } })));
    throw error;
  }
}
export async function getMyOrders(req, res) {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
  const filter = { user: req.user._id };
  const [orders, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit),
    Order.countDocuments(filter)
  ]);
  res.json({ orders, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}
export async function getOrder(req, res) {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) return res.status(404).json({ message: 'Order not found.' });
  res.json({ order });
}
