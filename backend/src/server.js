import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }), authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 }), orderRoutes);
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'FORMA Market API', timestamp: new Date().toISOString() }));
app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.code === 11000) return res.status(409).json({ message: 'A record with this value already exists.' });
  if (err.name === 'ValidationError') return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(', ') });
  res.status(500).json({ message: process.env.NODE_ENV === 'production' ? 'Something went wrong.' : err.message });
});
const port = process.env.PORT || 5000;
connectDB().then(() => app.listen(port, () => console.log(`FORMA API listening on ${port}`))).catch((error) => { console.error('Database connection failed:', error.message); process.exit(1); });
