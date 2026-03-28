// models/index.js
const mongoose = require('mongoose');

// ── User ──────────────────────────────────────────────────────────────────────
const userSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true },
    email:    { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profile: {
      college:       String,
      semester:      Number,
      monthlyIncome: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

// ── Plan (study / finance / goal) ─────────────────────────────────────────────
const planSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    type:   { type: String, enum: ['study', 'finance', 'goal'], required: true },
    title:  String,
    input:  mongoose.Schema.Types.Mixed,   // raw user inputs
    output: mongoose.Schema.Types.Mixed,   // AI-generated plan
  },
  { timestamps: true }
);

// ── Chat History ──────────────────────────────────────────────────────────────
const chatSchema = new mongoose.Schema(
  {
    userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    sessionId: String,
    messages: [
      {
        role:      { type: String, enum: ['user', 'assistant'] },
        content:   String,
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
const Plan = mongoose.model('Plan', planSchema);
const Chat = mongoose.model('Chat', chatSchema);

module.exports = { User, Plan, Chat };
