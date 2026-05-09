const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const handwritingRoutes = require('./routes/handwriting');
const gameRoutes = require('./routes/game');
const userRoutes = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

// Routes
app.use('/api/handwriting', handwritingRoutes);
app.use('/api/games', gameRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
