const Exposure = require("../models/Exposure");

const runOSINTScan = async (scanId, target) => {
  // MOCK OSINT DATA (for prototype demo)
  const results = [
    {
      scanId,
      type: "email",
      source: "github",
      value: `${target}@gmail.com`,
      risk: "HIGH"
    },
    {
      scanId,
      type: "username",
      source: "twitter",
      value: target,
      risk: "MEDIUM"
    },
    {
      scanId,
      type: "repository",
      source: "github",
      value: `https://github.com/${target}`,
      risk: "LOW"
    }
  ];

  await Exposure.insertMany(results);
  return results;
};

module.exports = { runOSINTScan };
