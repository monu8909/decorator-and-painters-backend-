const express = require("express");
const router = express.Router();
const { registerUser, getUser, getUserById, updateUser, deleteUser, markAttendance, calculatePayment, addPayment } = require("../controllers/authController");

router.post("/register-worker", registerUser);
router.get("/workers-list", getUser);
router.get("/find-worker/:id", getUserById);
router.put("/update-worker/:id", updateUser);
router.delete("/delete-worker/:id", deleteUser);
router.post("/mark-attendance", markAttendance);
router.get("/calculate-payment/:userId", calculatePayment);
router.post("/add-payment", addPayment);

module.exports = router;
