import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { subscribe } from '../controllers/newsletterController.js';
const router = Router();
const subscribeLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 8, standardHeaders: true, legacyHeaders: false });
router.post('/subscribe', subscribeLimit, subscribe);
export default router;
