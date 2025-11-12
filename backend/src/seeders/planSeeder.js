import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Plan from '../models/Plan.js';
import User from '../models/User.js'

dotenv.config();

const users = {
  name: 'Admin User',
  email: 'admin@gmail.com',
  password: 'admin123'
}

const plans = [
  {
    name: 'Basic',
    price: 9.99,
    features: [
      'Access to basic features',
      'Email support',
      '5 GB storage',
      'Single user account'
    ],
    duration: 30
  },
  {
    name: 'Pro',
    price: 29.99,
    features: [
      'All Basic features',
      'Priority email support',
      '50 GB storage',
      'Up to 5 user accounts',
      'Advanced analytics',
      'API access'
    ],
    duration: 30
  },
  {
    name: 'Enterprise',
    price: 99.99,
    features: [
      'All Pro features',
      '24/7 phone & email support',
      'Unlimited storage',
      'Unlimited user accounts',
      'Custom integrations',
      'Dedicated account manager',
      'SLA guarantee'
    ],
    duration: 30
  },
  {
    name: 'Annual Pro',
    price: 299.99,
    features: [
      'All Pro features',
      'Priority email support',
      '50 GB storage',
      'Up to 5 user accounts',
      'Advanced analytics',
      'API access',
      '2 months free (Annual billing)'
    ],
    duration: 365
  }
];

const seedPlans = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Plan.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing plans/users');

    await Plan.insertMany(plans);
    await User.insertOne(users);
    console.log('Plans seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding plans:', error);
    process.exit(1);
  }
};

seedPlans();
