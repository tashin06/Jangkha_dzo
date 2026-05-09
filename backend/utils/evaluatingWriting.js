const axios = require('axios');

async function evaluateWriting(imageData, targetAlphabet) {
  try {
    const response = await axios.post('http://127.0.0.1:5000/predict', {
      imageData,
      target: targetAlphabet
    });

    const confidence = response.data.confidence; // e.g. 0.87
    return confidence * 100;
  } catch (err) {
    console.error('Error calling ML model:', err.message);
    return 0; // fallback score
  }
}

module.exports = evaluateWriting;
