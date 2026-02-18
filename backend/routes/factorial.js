/**
 * routes/factorial.js
 * 
 * Demonstrates four Node.js API paradigms for the Factorial Learning Module:
 *
 * 1. SYNCHRONOUS API      GET /api/factorial/sync/:n
 * 2. CALLBACK API         GET /api/factorial/callback/:n
 * 3. PROMISE-BASED API    GET /api/factorial/promise/:n
 * 4. STREAMING API        GET /api/factorial/stream/:n
 * 5. HISTORY              GET/POST /api/factorial/history
 * 6. LEADERBOARD          GET/POST /api/factorial/leaderboard
 */

const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

// In-memory storage (replace with DB in production)
let history = [];
let leaderboard = [];

// Path to local data file for stream/callback demos
const DATA_FILE = path.join(__dirname, "../data/factorial_facts.json");

// ─── Utility: compute factorial synchronously ────────────────
function computeFactorial(n) {
  if (typeof n !== "number" || n < 0 || !Number.isInteger(n)) {
    throw new Error("Input must be a non-negative integer");
  }
  if (n > 20) throw new Error("Input too large (max 20 to avoid overflow)");
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

// ─── Utility: build step-by-step breakdown ──────────────────
function buildSteps(n) {
  if (n === 0) return [{ step: 1, multiply: "0!", partial: 1, explanation: "Special rule: 0! = 1" }];
  const steps = [];
  let running = 1;
  for (let i = 1; i <= n; i++) {
    running *= i;
    steps.push({
      step: i,
      multiply: `${i}`,
      partial: running,
      explanation: i === 1
        ? `Start with 1`
        : `${steps[i - 2].partial} × ${i} = ${running}`
    });
  }
  return steps;
}

// ─── Utility: ensure data directory exists ──────────────────
function ensureDataDir() {
  const dir = path.join(__dirname, "../data");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    const facts = {
      title: "Factorial Fun Facts",
      facts: [
        { n: 0, value: 1, fact: "0! = 1 — the empty product rule!" },
        { n: 1, value: 1, fact: "1! = 1 — only one way to arrange 1 item!" },
        { n: 2, value: 2, fact: "2! = 2 — AB or BA, two arrangements!" },
        { n: 3, value: 6, fact: "3! = 6 — like 6 ways to arrange RGB colours!" },
        { n: 4, value: 24, fact: "4! = 24 — a day has 24 hours, and 4! = 24!" },
        { n: 5, value: 120, fact: "5! = 120 — 5 fingers, 120 handshake orderings!" },
        { n: 6, value: 720, fact: "6! = 720 — more ways than minutes in half a day!" },
        { n: 7, value: 5040, fact: "7! = 5040 — Plato said 5040 was the ideal city size!" },
        { n: 10, value: 3628800, fact: "10! = 3,628,800 — over 3 million arrangements!" }
      ]
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(facts, null, 2));
  }
}

ensureDataDir();

// ════════════════════════════════════════════════════════════
// 1. SYNCHRONOUS API — blocks until done (simple, fast for small n)
// ════════════════════════════════════════════════════════════
/**
 * GET /api/factorial/sync/:n
 * Uses synchronous fs.readFileSync and synchronous computation.
 * Suitable for small quick lookups where blocking is acceptable.
 */
router.get("/sync/:n", (req, res) => {
  try {
    const n = parseInt(req.params.n, 10);

    // SYNCHRONOUS computation — blocks the event loop
    const result = computeFactorial(n);
    const steps = buildSteps(n);

    // SYNCHRONOUS file read — reads facts file synchronously
    let funFact = null;
    try {
      const fileContent = fs.readFileSync(DATA_FILE, "utf-8"); // SYNC
      const data = JSON.parse(fileContent);
      funFact = data.facts.find(f => f.n === n)?.fact || null;
    } catch (fileErr) {
      // File read failed — non-critical, continue without fact
    }

    // Log to history
    history.unshift({ n, result, method: "sync", timestamp: new Date().toISOString() });
    if (history.length > 50) history = history.slice(0, 50);

    res.json({
      method: "synchronous",
      description: "Computed using synchronous blocking operations",
      input: n,
      result,
      expression: n === 0 ? "0! = 1" : `${Array.from({ length: n }, (_, i) => n - i).join(" × ")} = ${result}`,
      steps,
      funFact,
      timestamp: new Date().toISOString()
    });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ════════════════════════════════════════════════════════════
// 2. CALLBACK API — traditional Node.js pattern
// ════════════════════════════════════════════════════════════
/**
 * GET /api/factorial/callback/:n
 * Uses fs.readFile with a callback — demonstrates the classic Node.js 
 * error-first callback pattern (non-blocking I/O).
 */
router.get("/callback/:n", (req, res) => {
  try {
    const n = parseInt(req.params.n, 10);
    const result = computeFactorial(n);
    const steps = buildSteps(n);

    // CALLBACK-based file read — non-blocking, uses callback when done
    fs.readFile(DATA_FILE, "utf-8", (err, fileContent) => {
      // Error-first callback pattern: first arg is error, second is data
      let funFact = null;

      if (!err) {
        try {
          const data = JSON.parse(fileContent);
          funFact = data.facts.find(f => f.n === n)?.fact || null;
        } catch (parseErr) {
          // JSON parse failed
        }
      }

      history.unshift({ n, result, method: "callback", timestamp: new Date().toISOString() });
      if (history.length > 50) history = history.slice(0, 50);

      // Response is sent inside callback — after async I/O completes
      res.json({
        method: "callback",
        description: "Computed using Node.js error-first callback pattern (non-blocking I/O)",
        input: n,
        result,
        expression: n === 0 ? "0! = 1" : `${Array.from({ length: n }, (_, i) => n - i).join(" × ")} = ${result}`,
        steps,
        funFact,
        timestamp: new Date().toISOString()
      });
    });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ════════════════════════════════════════════════════════════
// 3. PROMISE-BASED API — modern async/await
// ════════════════════════════════════════════════════════════
/**
 * GET /api/factorial/promise/:n
 * Uses fs.promises.readFile with async/await — the modern, clean approach
 * to asynchronous Node.js code with proper error handling via try/catch.
 */
router.get("/promise/:n", async (req, res) => {
  try {
    const n = parseInt(req.params.n, 10);
    const result = computeFactorial(n);
    const steps = buildSteps(n);

    // PROMISE-based file read — uses async/await syntax
    let funFact = null;
    try {
      const fileContent = await fs.promises.readFile(DATA_FILE, "utf-8"); // ASYNC/AWAIT
      const data = JSON.parse(fileContent);
      funFact = data.facts.find(f => f.n === n)?.fact || null;
    } catch (fileErr) {
      // Non-critical — continue without fun fact
    }

    history.unshift({ n, result, method: "promise", timestamp: new Date().toISOString() });
    if (history.length > 50) history = history.slice(0, 50);

    res.json({
      method: "promise",
      description: "Computed using Promise-based async/await (modern Node.js pattern)",
      input: n,
      result,
      expression: n === 0 ? "0! = 1" : `${Array.from({ length: n }, (_, i) => n - i).join(" × ")} = ${result}`,
      steps,
      funFact,
      timestamp: new Date().toISOString()
    });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ════════════════════════════════════════════════════════════
// 4. STREAMING API — streams data chunk by chunk
// ════════════════════════════════════════════════════════════
/**
 * GET /api/factorial/stream/:n
 * Streams the factorial computation results as newline-delimited JSON.
 * Uses Node.js Readable/Transform streams to send data chunk by chunk —
 * ideal for large data or real-time step-by-step output.
 */
router.get("/stream/:n", (req, res) => {
  try {
    const n = parseInt(req.params.n, 10);
    if (isNaN(n) || n < 0 || n > 20) {
      return res.status(400).json({ error: "n must be 0–20" });
    }

    // Set headers for streaming (Server-Sent Events / NDJSON)
    res.setHeader("Content-Type", "application/x-ndjson");
    res.setHeader("Transfer-Encoding", "chunked");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("X-Content-Type-Options", "nosniff");

    // Emit each step as a separate JSON chunk using streaming
    // This simulates real-time streaming of factorial computation steps
    const steps = buildSteps(n);
    let stepIndex = 0;

    // Write intro chunk
    res.write(JSON.stringify({
      type: "start",
      message: `Computing ${n}! step by step...`,
      totalSteps: steps.length
    }) + "\n");

    // Stream each step with a small delay (simulates real-time computation)
    const streamInterval = setInterval(() => {
      if (stepIndex < steps.length) {
        const step = steps[stepIndex];
        // Write each step as a separate stream chunk
        res.write(JSON.stringify({
          type: "step",
          stepNumber: step.step,
          multiply: step.multiply,
          partialResult: step.partial,
          explanation: step.explanation
        }) + "\n");
        stepIndex++;
      } else {
        // Final chunk — complete result
        const finalResult = computeFactorial(n);
        res.write(JSON.stringify({
          type: "complete",
          input: n,
          result: finalResult,
          expression: n === 0 ? "0! = 1" : `${Array.from({ length: n }, (_, i) => n - i).join(" × ")} = ${finalResult}`,
          message: `${n}! = ${finalResult} 🎉`
        }) + "\n");
        clearInterval(streamInterval);
        res.end();
      }
    }, 150); // 150ms between each streamed step

    // Handle client disconnect
    req.on("close", () => {
      clearInterval(streamInterval);
    });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ─── History endpoint ────────────────────────────────────────
// GET /api/factorial/history
router.get("/history", (req, res) => {
  res.json({
    count: history.length,
    history: history.slice(0, 20)
  });
});

// POST /api/factorial/history (clear)
router.delete("/history", (req, res) => {
  history = [];
  res.json({ message: "History cleared" });
});

// ─── Leaderboard endpoints ───────────────────────────────────
// GET /api/factorial/leaderboard
router.get("/leaderboard", (req, res) => {
  const sorted = [...leaderboard].sort((a, b) => b.score - a.score).slice(0, 10);
  res.json({ leaderboard: sorted });
});

// POST /api/factorial/leaderboard
router.post("/leaderboard", (req, res) => {
  const { name, score } = req.body;
  if (!name || score === undefined) {
    return res.status(400).json({ error: "name and score are required" });
  }
  const entry = {
    id: Date.now(),
    name: String(name).substring(0, 20),
    score: parseInt(score, 10),
    timestamp: new Date().toISOString()
  };
  leaderboard.push(entry);
  if (leaderboard.length > 100) leaderboard = leaderboard.slice(-100);
  res.status(201).json({ message: "Score added!", entry });
});

// ─── All factorials up to n ──────────────────────────────────
// GET /api/factorial/table/:max
router.get("/table/:max", async (req, res) => {
  try {
    const max = Math.min(parseInt(req.params.max, 10), 20);
    const table = Array.from({ length: max + 1 }, (_, i) => ({
      n: i,
      factorial: computeFactorial(i),
      expression: i <= 1 ? `${i}! = 1` : `${Array.from({ length: i }, (_, j) => i - j).join("×")} = ${computeFactorial(i)}`
    }));
    res.json({ max, table });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;