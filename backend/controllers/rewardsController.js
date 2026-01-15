let rewards = ["Star", "Badge", "Trophy"];

exports.getRewards = (req, res) => {
  res.json(rewards);
};

exports.addReward = (req, res) => {
  const { reward } = req.body;

  if (!reward) {
    return res.status(400).json({ error: "Reward is required" });
  }

  rewards.push(reward);

  res.json({
    message: "Reward added",
    rewards
  });
};
