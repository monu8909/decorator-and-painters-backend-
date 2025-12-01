const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://monurajput843320_db_user:M46U56xFfFYW8704@decorationbackend.8mcpyk7.mongodb.net/?appName=decorationbackend",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error);
    process.exit(1); // Stop the server
  }
};

module.exports = connectDB;
