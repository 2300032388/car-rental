import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  car: String,
  startTime: Date,
  endTime: Date,
  address: String
});

export default mongoose.model('Booking', bookingSchema);
