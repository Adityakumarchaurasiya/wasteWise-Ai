require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Backend reachable' });
});

// Authentication Routes
const authRouter = require('./routes/auth');
app.use('/api/auth', authRouter);

// Placeholder for SQL database connection (MySQL)
// Create a DB in your MySQL server and configure via env vars.
// For now, we keep the server runnable even without DB credentials.
app.get('/api/db', (req, res) => {
  res.json({ ok: true, message: 'DB endpoint placeholder (wire mysql2 when ready)' });
});

// If you add DB wiring later, define DB_* in backend/.env
// (MySQL example)
// const {
//   DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME
// } = process.env;

const { initDatabase } = require('./config/db');
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await initDatabase();
    app.listen(PORT, () => {
      console.log(`WasteWise backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server due to DB connection error:', error);
    process.exit(1);
  }
}

startServer();

