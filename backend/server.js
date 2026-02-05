const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Import routes
const rewardsRoute = require("./routes/rewards");
const starsRoute = require("./routes/stars");
const streakRoute = require("./routes/streak");

// Use routes
app.use("/api/rewards", rewardsRoute);
app.use("/api/stars", starsRoute);
app.use("/api/streak", streakRoute);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Learn Shapes API - Autism-Friendly Learning App",
    status: "Server is running",
    endpoints: {
      rewards: "/api/rewards",
      stars: "/api/stars",
      streak: "/api/streak"
    }
  });
});

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    message: `Cannot ${req.method} ${req.url}`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Learn Shapes Backend Server running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at:`);
  console.log(`   - http://localhost:${PORT}/api/rewards`);
  console.log(`   - http://localhost:${PORT}/api/stars`);
  console.log(`   - http://localhost:${PORT}/api/streak`);
});

module.exports = app;