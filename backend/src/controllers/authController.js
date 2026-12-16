import User from '../models/User.js';
import { createToken, safeUser } from '../utils/token.js';

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
  if (password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ message: 'An account with this email already exists.' });
  const user = await User.create({ name: name.trim(), email, password });
  res.status(201).json({ token: createToken(user), user: safeUser(user) });
}
export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) return res.status(401).json({ message: 'Email or password is incorrect.' });
  if (user.isActive === false) return res.status(403).json({ message: 'This account has been suspended. Please contact support.' });
  res.json({ token: createToken(user), user: safeUser(user) });
}
export async function me(req, res) { res.json({ user: safeUser(req.user) }); }
