/**
 * routes/stars.js
 */
const express = require("express");
const router = express.Router();

let totalStars = 0;

router.get("/", (req, res) => {
  res.json({ stars: totalStars });
});

router.post("/add", (req, res) => {
  totalStars++;
  res.json({ stars: totalStars, message: "⭐ Star earned!" });
});

router.post("/set", (req, res) => {
  const { count } = req.body;
  if (typeof count === "number" && count >= 0) {
    totalStars = count;
    res.json({ stars: totalStars });
  } else {
    res.status(400).json({ error: "count must be a non-negative number" });
  }
});

module.exports = router;