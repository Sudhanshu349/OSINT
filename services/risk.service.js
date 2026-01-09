const calculateRiskSummary = (exposures) => {
    const summary = { HIGH: 0, MEDIUM: 0, LOW: 0 };
  
    exposures.forEach(e => {
      summary[e.risk]++;
    });
  
    return summary;
  };
  
  module.exports = { calculateRiskSummary };
  