/**
 * server.js — Shape Fun! + Factorial Learning Backend
 * 
 * Demonstrates four types of Node.js APIs:
 * 1. Synchronous API   — readFileSync, computeFactorialSync
 * 2. Callback API      — fs.readFile with callback
 * 3. Promise-based API — async/await with fs.promises
 * 4. Streaming API     — fs.createReadStream for file streaming
 */

const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Routes ──────────────────────────────────────────────────
const rewardsRouter = require("./routes/rewards");
const starsRouter = require("./routes/stars");
const streakRouter = require("./routes/streak");
const factorialRouter = require("./routes/factorial");

app.use("/api/rewards", rewardsRouter);
app.use("/api/stars", starsRouter);
app.use("/api/streak", streakRouter);
app.use("/api/factorial", factorialRouter);

// ─── Root ────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    message: "Shape Fun! + Factorial Learning API",
    endpoints: {
      rewards: "/api/rewards",
      stars: "/api/stars",
      streak: "/api/streak",
      factorial: {
        sync:    "/api/factorial/sync/:n",
        callback:"/api/factorial/callback/:n",
        promise: "/api/factorial/promise/:n",
        stream:  "/api/factorial/stream/:n",
        history: "/api/factorial/history",
        leaderboard: "/api/factorial/leaderboard"
      }
    }
  });
});

// ─── Start server ────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Shape Fun! API running on http://localhost:${PORT}`);
  console.log(`\nAPI endpoints available at:`);
  console.log(`  - http://localhost:${PORT}/api/rewards`);
  console.log(`  - http://localhost:${PORT}/api/stars`);
  console.log(`  - http://localhost:${PORT}/api/streak`);
  console.log(`  - http://localhost:${PORT}/api/factorial/sync/5`);
  console.log(`  - http://localhost:${PORT}/api/factorial/promise/5`);
  console.log(`  - http://localhost:${PORT}/api/factorial/stream/5\n`);
});

module.exports = app;