const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const enquiryRoutes = require("./enquiryRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/enquiry", enquiryRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("Mongo Error:", err.message));

// Test Route
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

// Server Start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});