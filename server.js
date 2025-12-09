const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const app = express();
const PORT = 5000;

app.use(cors());
// Middleware to read JSON
app.use(express.json());
// Connect MongoDB
connectDB();

const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/booking", bookingRoutes);
// Default route
app.get("/", (req, res) => {
  res.send("Node.js backend server is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
