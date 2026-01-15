const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// IMPORT ROUTES
const starsRoute = require("./routes/stars");
const rewardsRoute = require("./routes/rewards");
const streakRoute = require("./routes/streak");

app.use("/api/stars", starsRoute);
app.use("/api/rewards", rewardsRoute);
app.use("/api/streak", streakRoute);

app.get("/", (req, res) => {
  res.send({ message: "Backend is running successfully!" });
});

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
