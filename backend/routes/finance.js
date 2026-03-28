// routes/finance.js
const express = require('express');
const router  = express.Router();
const { generateFinancePlan } = require('../services/aiService');
const { Plan } = require('../models');

// POST /api/finance/generate
router.post('/generate', async (req, res) => {
  try {
    const { income, expenses, savingGoal, userId } = req.body;

    if (!income) return res.status(400).json({ error: 'income is required' });

    const plan = await generateFinancePlan({ income, expenses: expenses || {}, savingGoal });

    if (userId) {
      await Plan.create({
        userId,
        type:  'finance',
        title: `Finance Plan – ₹${income}/month`,
        input: { income, expenses, savingGoal },
        output: plan,
      });
    }

    res.json({ success: true, plan });
  } catch (err) {
    console.error('Finance plan error:', err.message);
    res.status(500).json({ error: 'Failed to generate finance plan', details: err.message });
  }
});

module.exports = router;
