// routes/study.js
const express = require('express');
const router  = express.Router();
const { generateStudyPlan } = require('../services/aiService');
const { Plan } = require('../models');

// POST /api/study/generate
router.post('/generate', async (req, res) => {
  try {
    const { subjects, examDate, hoursPerDay, userId } = req.body;

    if (!subjects?.length || !examDate || !hoursPerDay) {
      return res.status(400).json({ error: 'subjects, examDate, hoursPerDay are required' });
    }

    const plan = await generateStudyPlan({ subjects, examDate, hoursPerDay });

    // Persist if userId provided
    if (userId) {
      await Plan.create({
        userId,
        type:  'study',
        title: `Study Plan – ${subjects.join(', ')}`,
        input: { subjects, examDate, hoursPerDay },
        output: plan,
      });
    }

    res.json({ success: true, plan });
  } catch (err) {
    console.error('Study plan error:', err.message);
    res.status(500).json({ error: 'Failed to generate study plan', details: err.message });
  }
});

// GET /api/study/history/:userId
router.get('/history/:userId', async (req, res) => {
  try {
    const plans = await Plan.find({ userId: req.params.userId, type: 'study' }).sort({ createdAt: -1 });
    res.json({ success: true, plans });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

module.exports = router;
