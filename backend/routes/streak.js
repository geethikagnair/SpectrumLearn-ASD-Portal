/**
 * routes/streak.js
 * 
 * Day-based streak tracking:
 * - Streak increments ONCE per calendar day (date changes at midnight)
 * - If a day is MISSED (gap > 1 day since last activity), streak RESETS to 1
 * - Streak persists across server restarts via in-memory store
 *   (in production, replace with a database)
 * 
 * How it works:
 * 1. GET /api/streak       — returns current streak + lastDay + daysSinceLastActivity
 * 2. POST /api/streak/checkin — called when user opens the app
 *    - If today === lastDay     → no change (already checked in today)
 *    - If yesterday === lastDay → streak++ (consecutive day!)
 *    - If gap > 1 day          → streak resets to 1 (missed a day)
 * 3. POST /api/streak/reset    — manual reset (for testing/admin)
 */

const express = require("express");
const router = express.Router();

// ── State (replace with DB in production) ────────────────────
let streak = 0;
let lastCheckinDate = null; // ISO date string "YYYY-MM-DD"
let longestStreak = 0;
let totalCheckins = 0;

// ── Helpers ──────────────────────────────────────────────────

/** Returns today's date as "YYYY-MM-DD" in local time */
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Returns yesterday's date as "YYYY-MM-DD" */
function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Calculate how many calendar days ago a date string was */
function daysAgo(dateStr) {
  if (!dateStr) return Infinity;
  const then = new Date(dateStr + "T00:00:00");
  const now = new Date(todayStr() + "T00:00:00");
  return Math.round((now - then) / (1000 * 60 * 60 * 24));
}

// ── Routes ───────────────────────────────────────────────────

/**
 * GET /api/streak
 * Returns current streak status without modifying it.
 */
router.get("/", (req, res) => {
  const today = todayStr();
  const daysSinceLast = daysAgo(lastCheckinDate);
  const alreadyCheckedInToday = lastCheckinDate === today;
  const streakBroken = lastCheckinDate && daysSinceLast > 1;

  res.json({
    streak,
    longestStreak,
    totalCheckins,
    lastCheckinDate,
    today,
    daysSinceLast: lastCheckinDate ? daysSinceLast : null,
    alreadyCheckedInToday,
    streakBroken,
    status: alreadyCheckedInToday
      ? "checked_in_today"
      : streakBroken
      ? "streak_broken"
      : streak === 0
      ? "no_streak_yet"
      : "streak_active"
  });
});

/**
 * POST /api/streak/checkin
 * Call this when user opens/uses the app each day.
 * 
 * Logic:
 * - today === lastCheckinDate  → already checked in, no change
 * - yesterday === lastCheckinDate → consecutive! streak++
 * - gap > 1 day (or no prior checkin) → streak resets to 1
 */
router.post("/checkin", (req, res) => {
  const today = todayStr();
  const yesterday = yesterdayStr();
  const daysSinceLast = daysAgo(lastCheckinDate);

  let action;
  let message;

  if (lastCheckinDate === today) {
    // Already checked in today — no change
    action = "already_checked_in";
    message = `You already checked in today! 🌟 Streak: ${streak} days`;

  } else if (lastCheckinDate === yesterday || daysSinceLast === 1) {
    // Consecutive day — extend streak
    streak++;
    lastCheckinDate = today;
    totalCheckins++;
    if (streak > longestStreak) longestStreak = streak;
    action = "streak_extended";
    message = `🔥 Amazing! Day ${streak} in a row! Keep going!`;

  } else if (!lastCheckinDate) {
    // First ever checkin
    streak = 1;
    lastCheckinDate = today;
    totalCheckins++;
    longestStreak = Math.max(longestStreak, 1);
    action = "first_checkin";
    message = `🌱 Welcome! Your learning streak starts today!`;

  } else {
    // Gap > 1 day — streak broken, reset to 1
    const missed = daysSinceLast - 1;
    streak = 1;
    lastCheckinDate = today;
    totalCheckins++;
    action = "streak_reset";
    message = `😢 You missed ${missed} day${missed > 1 ? "s" : ""}. Streak reset! But you're back — Day 1! 💪`;
  }

  res.json({
    streak,
    longestStreak,
    totalCheckins,
    lastCheckinDate,
    action,
    message,
    today
  });
});

/**
 * POST /api/streak/reset
 * Manual reset (for testing or admin use).
 */
router.post("/reset", (req, res) => {
  streak = 0;
  lastCheckinDate = null;
  res.json({
    streak,
    longestStreak,
    totalCheckins,
    message: "Streak reset to 0"
  });
});

/**
 * GET /api/streak/status
 * Detailed status endpoint — useful for displaying to user.
 */
router.get("/status", (req, res) => {
  const today = todayStr();
  const daysSinceLast = daysAgo(lastCheckinDate);
  const alreadyToday = lastCheckinDate === today;

  res.json({
    currentStreak: streak,
    longestStreak,
    totalCheckins,
    lastCheckinDate,
    alreadyCheckedInToday: alreadyToday,
    daysSinceLastActivity: lastCheckinDate ? daysSinceLast : null,
    encouragement: streak >= 7
      ? "🏆 One week streak! You're a champion!"
      : streak >= 3
      ? "🔥 Great momentum! Keep it up!"
      : streak >= 1
      ? "🌱 Good start! Come back tomorrow!"
      : "👋 Start your streak today!"
  });
});

module.exports = router;