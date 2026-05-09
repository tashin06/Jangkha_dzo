exports.registerUser = (req, res) => {
  const { username } = req.body;
  const userId = Math.floor(Math.random() * 100000);
  res.json({ userId, username, points: 0 });
};

exports.getUserProfile = (req, res) => {
  const { userId } = req.params;
  res.json({ userId, username: 'DemoUser', points: 300 });
};
