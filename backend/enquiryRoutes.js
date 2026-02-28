const express = require("express");
const router = express.Router();
const Enquiry = require("./enquiry");
const axios = require("axios");

router.post("/", async (req, res) => {
  try {
    const { name, email, country, phone, eventType, message } = req.body;

    // 1️⃣ Save to MongoDB
    const newEnquiry = new Enquiry({
      name,
      email,
      country,
      phone,
      eventType,
      message
    });

    await newEnquiry.save();

    // 2️⃣ Send to Google Apps Script
    await axios.post(
      "https://script.google.com/macros/s/AKfycbxB3G3Y7Iq8KgqVwBBFTrsBIhrcvArKbc0THoo8LTNXKMnyXI4mAqFAZs_TKduNjN5G/exec",
      {
        fullName: name,
        email,
        country,
        phone,
        eventType,
        message
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    res.status(201).json({
      success: true,
      message: "Saved to MongoDB & Google Sheets"
    });

  } catch (error) {
    console.log("Save Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to save enquiry"
    });
  }
});

module.exports = router;