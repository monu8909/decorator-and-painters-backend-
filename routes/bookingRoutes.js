const express = require("express");
const router = express.Router();
const { createBooking, getAllBookings, updateBookingStatus } = require("../controllers/bookingController");

// Create a booking
router.post("/create-booking", createBooking);

// Get all bookings
// Note: You should ideally protect this route with middleware
router.get("/bookings", getAllBookings);

// Update booking status
router.patch("/:id/status", updateBookingStatus);

module.exports = router;
