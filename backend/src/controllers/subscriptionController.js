import Subscription from '../models/Subscription.js';
import Plan from '../models/Plan.js';

export const subscribe = async (req, res, next) => {
  try {
    const { planId } = req.params;
    const userId = req.user._id;

    const plan = await Plan.findById(planId);
    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found'
      });
    }

    await Subscription.updateMany(
      { user_id: userId, status: 'active' },
      { status: 'cancelled' }
    );

    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + plan.duration);

    const subscription = await Subscription.create({
      user_id: userId,
      plan_id: planId,
      start_date: startDate,
      end_date: endDate,
      status: 'active'
    });

    const populatedSubscription = await Subscription.findById(subscription._id)
      .populate('plan_id', 'name price features duration');

    res.status(201).json({
      success: true,
      message: 'Subscription created successfully',
      data: populatedSubscription
    });
  } catch (error) {
    next(error);
  }
};

export const getMySubscription = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const subscription = await Subscription.findOne({
      user_id: userId,
      status: 'active'
    }).populate('plan_id', 'name price features duration');

    if (!subscription) {
      return res.json({
        success: true,
        data: null,
        message: 'No active subscription found'
      });
    }

    if (new Date() > subscription.end_date) {
      subscription.status = 'expired';
      await subscription.save();
      
      return res.json({
        success: true,
        data: null,
        message: 'Subscription has expired'
      });
    }

    res.json({
      success: true,
      data: subscription
    });
  } catch (error) {
    next(error);
  }
};
