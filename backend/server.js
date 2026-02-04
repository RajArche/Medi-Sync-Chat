const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const chatRoutes = require('./routes/chatRoutes');
app.use('/api/chat', chatRoutes);

app.get('/', (req, res) => {
  res.send('Synap Chat Backend is Running');
});

// Database Connection Test
db.connect()
  .then(() => console.log('Connected to PostgreSQL Database'))
  .catch(err => console.error('Database connection error', err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
