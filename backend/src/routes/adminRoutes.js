import express from 'express';
import { getAllSubscriptions } from '../controllers/adminController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/subscriptions', authenticate, authorize('admin'), getAllSubscriptions);

export default router;
