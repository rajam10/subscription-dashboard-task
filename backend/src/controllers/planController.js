import Plan from '../models/Plan.js';

export const getAllPlans = async (req, res, next) => {
  try {
    const plans = await Plan.find();
    console.log('Plans',plans)
    res.json({
      success: true,
      data: plans
    });
  } catch (error) {
    next(error);
  }
};
