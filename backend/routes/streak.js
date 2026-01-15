const express = require("express");
const router = express.Router();

let streak = 0;
let lastDay = null;

// GET streak
router.get("/", (req, res) => {
  res.json({ streak });
});

// INCREMENT streak only once per day
router.post("/increment", (req, res) => {
  const today = new Date().toDateString();

  if (today !== lastDay) {
    streak++;
    lastDay = today;
  }

  res.json({ streak });
});

module.exports = router;
