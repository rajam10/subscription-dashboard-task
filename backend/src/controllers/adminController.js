import Subscription from '../models/Subscription.js';

export const getAllSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find()
      .populate('user_id', 'name email')
      .populate('plan_id', 'name price duration')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: subscriptions
    });
  } catch (error) {
    next(error);
  }
};
