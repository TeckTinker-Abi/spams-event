const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String
    },
    country: {
  type: String
},
    phone: {
      type: String
    },
    eventType: {
      type: String
    },
    message: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enquiry", enquirySchema);