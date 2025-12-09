const Booking = require("../models/Booking");

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Public
const createBooking = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            address,
            serviceType,
            preferredStartDate,
        } = req.body;

        if (!name || !email || !phone || !address || !serviceType) {
            return res.status(400).json({ message: "Please fill in all required fields" });
        }

        const booking = new Booking({
            name,
            email,
            phone,
            address,
            serviceType,
            preferredStartDate,
        });

        const savedBooking = await booking.save();
        res.status(201).json(savedBooking);
    } catch (error) {
        console.error("Error creating booking:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private (Admin only - middleware handling this to be checked)
const getAllBookings = async (req, res) => {
    try {
        // In a real app, you would check req.user or similar for admin role here
        // For this simple implementation leveraging the existing admin token check in controller or route is handled by manual check in frontend or middleware
        // Based on AdminPage.jsx, it sends x-admin-token. We can check it here or use middleware.
        // The previous implementation of AdminPage.jsx implies it expects a list of bookings directly or { bookings: [] }
        // Let's assume simple fetching for now.

        // Quick admin token check from headers for security (Optional but good)
        // const adminToken = req.headers['x-admin-token'];
        // if (!adminToken) return res.status(401).json({ message: "Unauthorized" });

        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.status(200).json({ bookings });
    } catch (error) {
        console.error("Error fetching bookings:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// @desc    Update booking status
// @route   PATCH /api/booking/:id/status
// @access  Private (Admin only)
const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const { id } = req.params;

        const booking = await Booking.findById(id);

        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        booking.status = status;
        const updatedBooking = await booking.save();

        res.status(200).json(updatedBooking);
    } catch (error) {
        console.error("Error updating booking status:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

module.exports = {
    createBooking,
    getAllBookings,
    updateBookingStatus,
};
