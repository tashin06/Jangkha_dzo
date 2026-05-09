const express = require('express');
const router = express.Router();
const { evaluateHandwriting } = require('../controllers/handwritingController');

router.post('/evaluate', evaluateHandwriting);

module.exports = router;
