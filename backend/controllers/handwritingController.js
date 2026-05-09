const evaluateWriting = require('../utils/evaluateWriting');
const starRating = require('../utils/starRating');

exports.evaluateHandwriting = async (req, res) => {
  try {
    const { imageData, targetAlphabet } = req.body;

    // Score from ML model
    const score = await evaluateWriting(imageData, targetAlphabet); // returns 0–100

    // Translate to stars
    const stars = starRating(score);

    res.json({ score, stars });
  } catch (error) {
    console.error('Error evaluating handwriting:', error);
    res.status(500).json({ error: 'Failed to evaluate handwriting' });
  }
};
