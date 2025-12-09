const User = require("../models/User");

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    try {
        const { name, mobileNumber, dailyRate } = req.body;

        // Check if user already exists
        const userExists = await User.findOne({ mobileNumber });
        if (userExists) {
            return res.status(400).json({ message: "User already exists with this mobile number" });
        }

        // Create new user
        const user = await User.create({
            name,
            mobileNumber,
            dailyRate
        });

        if (user) {
            res.status(201).json({
                _id: user.id,
                name: user.name,
                mobileNumber: user.mobileNumber,
                dailyRate: user.dailyRate,
                message: "User registered successfully",
            });
        } else {
            res.status(400).json({ message: "Invalid user data" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};
const getUser = async (req, res) => {
    try {
        const users = await User.find();
        if (!users) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
}
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
}
const updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
}
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
}
const markAttendance = async (req, res) => {
    try {
        const { userId, date, status } = req.body;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Check if attendance for this date already exists
        const existingAttendance = user.attendance.find(
            (record) => new Date(record.date).toDateString() === new Date(date).toDateString()
        );

        if (existingAttendance) {
            existingAttendance.status = status;
        } else {
            user.attendance.push({ date, status });
        }

        await user.save();

        res.status(200).json({ message: "Attendance marked successfully", attendance: user.attendance });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};
const calculatePayment = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        let totalDays = 0;
        user.attendance.forEach((record) => {
            if (record.status === "Present") {
                totalDays += 1;
            } else if (record.status === "Half Day") {
                totalDays += 0.5;
            }
        });

        const totalAmount = totalDays * user.dailyRate;
        user.totalAmount = totalAmount;
        await user.save();

        res.status(200).json({
            message: "Payment calculated successfully",
            totalDays,
            dailyRate: user.dailyRate,
            totalAmount: user.totalAmount,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};
const addPayment = async (req, res) => {
    try {
        const { userId, amount, type, note } = req.body;
        console.log("fmkdjfkjdf", userId, amount, type, note);


        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Add payment to history
        user.payments.push({
            amount,
            type,
            note,
            date: new Date()
        });

        // Update aggregates
        if (type === 'advance') {
            user.AdvanceAmount = (user.AdvanceAmount || 0) + Number(amount);
        } else if (type === 'salary' || type === 'bonus') {
            user.TotalPaid = (user.TotalPaid || 0) + Number(amount);
        }

        await user.save();

        res.status(200).json({
            message: "Payment recorded successfully",
            payment: user.payments[user.payments.length - 1],
            AdvanceAmount: user.AdvanceAmount,
            TotalPaid: user.TotalPaid
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};
module.exports = {
    registerUser,
    getUser,
    getUserById,
    updateUser,
    deleteUser,
    markAttendance,
    calculatePayment,
    addPayment,
};



