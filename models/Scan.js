const mongoose = require("mongoose");

const scanSchema = new mongoose.Schema(
  {
    target: String,
    platforms: [String],
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Scan", scanSchema);
