import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  name: String,
  brand: String,
  year: Number,
  pricePerDay: Number,
  available: Boolean,
});

export default mongoose.model('Car', carSchema);
