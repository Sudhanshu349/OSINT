const mongoose = require("mongoose");

const exposureSchema = new mongoose.Schema(
  {
    scanId: mongoose.Schema.Types.ObjectId,
    type: String,      // email, username, repo, image
    source: String,    // github, twitter, etc
    value: String,
    risk: String       // LOW / MEDIUM / HIGH
  },
  { timestamps: true }
);

module.exports = mongoose.model("Exposure", exposureSchema);
