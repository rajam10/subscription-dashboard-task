import mongoose from 'mongoose';

const planSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  features: [{
    type: String,
    required: true
  }],
  duration: {
    type: Number,
    required: true,
    description: 'Duration in days'
  }
}, {
  timestamps: true
});

export default mongoose.model('Plan', planSchema);
