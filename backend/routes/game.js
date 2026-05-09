const express = require('express');
const router = express.Router();
const { getGames, submitGameResult } = require('../controllers/gameController');

router.get('/', getGames); // Get all games
router.post('/submit', submitGameResult); // Submit results

module.exports = router;
