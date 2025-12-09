const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        mobileNumber: {
            type: String,
            required: true,
            unique: true,
        },
        dailyRate: {
            type: Number,
            required: true,
        },
        attendance: [
            {
                date: {
                    type: Date,
                    required: true
                },
                status: {
                    type: String,
                    enum: ['Present', 'Absent', 'Half Day'],
                    default: 'Present'
                }
            }
        ],
        AdvanceAmount: {
            type: Number,
            required: false,

        },
        TotalEarned: {
            type: Number,
            required: false,
        },
        TotalPaid: {
            type: Number,
            required: false,
        },
        paymentStatus: {
            type: String,
            required: false,
        },
        paymentType: {
            type: String,
            enum: ['Advance', 'Salary', 'Bonus'],
            required: false,
        },
        payments: [
            {
                amount: {
                    type: Number,
                    required: true
                },
                type: {
                    type: String,
                    enum: ['advance', 'salary', 'bonus'],
                    required: true
                },
                note: {
                    type: String,
                    required: false
                },
                date: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
