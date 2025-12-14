import express from 'express';
import {
  getAdminDashboard,
  getUsers,
  updateUser
} from '../controllers/adminController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all routes and restrict to admin
router.use(protect);
router.use(restrictTo('admin'));

// Dashboard
router.get('/dashboard', getAdminDashboard);

// User management
router.get('/users', getUsers);
router.patch('/users/:id', updateUser);

export default router; 