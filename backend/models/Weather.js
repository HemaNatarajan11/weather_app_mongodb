const mongoose = require("mongoose");

const weatherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  temperature: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Weather", weatherSchema);
