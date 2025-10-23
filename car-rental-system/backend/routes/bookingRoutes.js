import express from 'express';
import { createBooking, getBookings, deleteBooking } from '../controllers/bookingController.js';

const router = express.Router();

router.get('/', getBookings);
router.post('/', createBooking);
router.delete('/:id', deleteBooking);

export default router;
