exports.getGames = (req, res) => {
  const games = [
    { id: 1, type: 'matching', question: 'Match Ka with image', correctAnswer: 'Ka' },
    { id: 2, type: 'mcq', question: 'Which is Ga?', options: ['Ka', 'Ga', 'Nga'], correct: 'Ga' }
  ];
  res.json(games);
};

exports.submitGameResult = (req, res) => {
  const { userId, gameId, score } = req.body;
  console.log(`User ${userId} submitted score ${score} for game ${gameId}`);
  res.json({ message: 'Score submitted!' });
};
