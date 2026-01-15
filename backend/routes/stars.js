const express = require("express");
const router = express.Router();

let totalStars = 0;

// GET stars
router.get("/", (req, res) => {
  res.json({ stars: totalStars });
});

// ADD star
router.post("/add", (req, res) => {
  totalStars++;
  res.json({ stars: totalStars });
});

module.exports = router;
