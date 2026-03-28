// FinEdu AI – Express Server Entry Point
require('dotenv').config();
const express  = require('express');
const cors     = require('cors');
const mongoose = require('mongoose');

const studyRoutes   = require('./routes/study');
const financeRoutes = require('./routes/finance');
const goalRoutes    = require('./routes/goal');
const chatRoutes    = require('./routes/chat');
const userRoutes    = require('./routes/user');

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/study',   studyRoutes);
app.use('/api/finance', financeRoutes);
app.use('/api/goal',    goalRoutes);
app.use('/api/chat',    chatRoutes);
app.use('/api/user',    userRoutes);

// Health check
app.get('/', (_req, res) => res.json({ status: 'FinEdu AI Backend Running ✅' }));

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/finedu')
  .then(() => {
    console.log('✅ MongoDB Connected');
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
