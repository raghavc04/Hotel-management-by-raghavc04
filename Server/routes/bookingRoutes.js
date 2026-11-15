import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { checkAvailabilityAPI, createBooking, getUserBookings, getHotelBookings } from '../controllers/bookingController.js';

const bookingRouter = express.Router();

// check availability of room
bookingRouter.post('/check-availability', checkAvailabilityAPI);

// create new booking
bookingRouter.post('/book', protect, createBooking);

// get all bookings for a user
bookingRouter.get('/user', protect, getUserBookings);

// get all bookings for a hotel
bookingRouter.get('/hotel', protect, getHotelBookings);

export default bookingRouter;
