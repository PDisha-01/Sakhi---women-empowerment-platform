function getHealthStatus() {
  return {
    success: true,
    message: "Sakhi API is running",
  };
}

module.exports = {
  getHealthStatus,
};