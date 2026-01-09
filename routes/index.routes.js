const express = require("express");
const Scan = require("../models/Scan");
const Exposure = require("../models/Exposure");
const { calculateRiskSummary } = require("../services/risk.service");

const router = express.Router();

router.get("/", async (req, res) => {
  const scans = await Scan.find().sort({ createdAt: -1 });
  res.render("dashboard", { scans });
});

router.get("/scan/:id", async (req, res) => {
  const exposures = await Exposure.find({ scanId: req.params.id });
  const riskSummary = calculateRiskSummary(exposures);

  res.render("risk", { exposures, riskSummary });
});

router.get("/graph/:id", async (req, res) => {
  const exposures = await Exposure.find({ scanId: req.params.id });
  res.render("graph", { exposures });
});

module.exports = router;
