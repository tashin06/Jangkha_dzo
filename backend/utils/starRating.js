function starRating(score) {
  if (score >= 90) return 5;
  if (score >= 75) return 4;
  if (score >= 50) return 3;
  if (score >= 30) return 2;
  return 1;
}

module.exports = starRating;
