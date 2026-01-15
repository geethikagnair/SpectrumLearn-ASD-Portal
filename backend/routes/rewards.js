const express = require("express");
const router = express.Router();

let stars = 0; // TEMP — stored in memory

// Get total stars
router.get("/stars", (req, res) => {
  res.json({ stars });
});

// Add stars (when user earns one)
router.post("/add", (req, res) => {
  stars += 1;
  res.json({ message: "Star added", stars });
});

module.exports = router;
