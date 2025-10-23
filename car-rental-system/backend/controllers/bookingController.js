import Booking from '../models/Booking.js';

export const createBooking = async (req, res) => {
  const { name, email, car, startTime, endTime, address } = req.body;
  const booking = new Booking({ name, email, car, startTime, endTime, address });
  await booking.save();
  res.status(201).json(booking);
};

export const getBookings = async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
};

export const deleteBooking = async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: 'Booking deleted' });
};
