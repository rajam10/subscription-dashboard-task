import express from 'express';
import { subscribe, getMySubscription } from '../controllers/subscriptionController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/subscribe/:planId', authenticate, subscribe);
router.get('/my-subscription', authenticate, getMySubscription);

export default router;
