/**
 * routes/rewards.js
 * Manages star rewards and achievements for the Shape Fun! platform
 */
const express = require("express");
const router = express.Router();

let stars = 0;
let rewards = ["Star", "Badge", "Trophy"];

// GET /api/rewards/stars — Get total stars
router.get("/stars", (req, res) => {
  res.json({ stars, message: `You have ${stars} stars!` });
});

// POST /api/rewards/add — Add a star
router.post("/add", (req, res) => {
  stars += 1;
  res.json({ message: "⭐ Star added!", stars });
});

// GET /api/rewards — Get all rewards
router.get("/", (req, res) => {
  res.json({ rewards, stars });
});

// POST /api/rewards — Add custom reward
router.post("/", (req, res) => {
  const { reward } = req.body;
  if (!reward) return res.status(400).json({ error: "Reward is required" });
  rewards.push(reward);
  res.json({ message: "Reward added", rewards });
});

// DELETE /api/rewards/reset — Reset stars
router.delete("/reset", (req, res) => {
  stars = 0;
  res.json({ message: "Stars reset", stars });
});

module.exports = router;