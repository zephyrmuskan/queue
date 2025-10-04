// Mock ML prediction service
export const predictWaitTime = (queueLength) => {
  // simple model: 5 minutes per person
  return (queueLength + 1) * 5;
};
