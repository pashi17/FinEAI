// routes/goal.js
const express = require('express');
const router  = express.Router();
const { generateGoalPlan } = require('../services/aiService');
const { Plan } = require('../models');

// POST /api/goal/generate
router.post('/generate', async (req, res) => {
  try {
    const { goalName, targetAmount, months, income, userId } = req.body;

    if (!goalName || !targetAmount || !months || !income) {
      return res.status(400).json({ error: 'goalName, targetAmount, months, income are required' });
    }

    const plan = await generateGoalPlan({ goalName, targetAmount, months, income });

    if (userId) {
      await Plan.create({
        userId,
        type:  'goal',
        title: `Goal: ${goalName}`,
        input: { goalName, targetAmount, months, income },
        output: plan,
      });
    }

    res.json({ success: true, plan });
  } catch (err) {
    console.error('Goal plan error:', err.message);
    res.status(500).json({ error: 'Failed to generate goal plan', details: err.message });
  }
});

module.exports = router;
