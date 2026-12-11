import { Router } from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { allOrders, dashboard, updateOrderStatus } from '../controllers/adminController.js';
const router = Router();
router.use(protect, adminOnly);
router.get('/dashboard', dashboard);
router.get('/orders', allOrders);
router.patch('/orders/:id/status', updateOrderStatus);
export default router;
