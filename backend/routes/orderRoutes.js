import express from 'express';
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getAllOrders,
  getDashboardStats
} from '../controllers/orderController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// User routes
router.post('/', verifyToken, createOrder);
router.get('/user', verifyToken, getOrders);
router.get('/user/:id', verifyToken, getOrderById);
router.put('/user/:id/cancel', verifyToken, cancelOrder);

// Admin routes
router.get('/admin/all', requireAdmin, getAllOrders);
router.put('/admin/:id/status', requireAdmin, updateOrderStatus);
router.get('/admin/stats', requireAdmin, getDashboardStats);

export default router;
