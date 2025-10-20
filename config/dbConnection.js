// data base connection file
// This file is responsible for connecting to the MongoDB database using Mongoose.

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const db = mongoose.connection;
    db.on("connected", () => {
      console.log("MongoDB connected successfully");
    });

  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
};

module.exports = connectDB;
