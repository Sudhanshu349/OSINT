const express = require("express");
const Scan = require("../models/Scan");
const { runOSINTScan } = require("../services/osint.service");

const router = express.Router();

router.post("/", async (req, res) => {
  const { target } = req.body;

  const scan = await Scan.create({
    target,
    platforms: ["github", "twitter"]
  });

  await runOSINTScan(scan._id, target);

  res.redirect(`/scan/${scan._id}`);
});

module.exports = router;
