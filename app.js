const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB URL
const dbUrl = 'mongodb://127.0.0.1:27017/StayHub';

// Connect to MongoDB
mongoose.connect(dbUrl)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

// Sample Route (you can delete it later)
app.get("/", (req, res) => {
  res.send("StayHub API is running...");
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
