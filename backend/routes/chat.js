// routes/chat.js
const express = require('express');
const router  = express.Router();
const { chatWithAI } = require('../services/aiService');
const { Chat } = require('../models');

// POST /api/chat/message
router.post('/message', async (req, res) => {
  try {
    const { messages, userContext, sessionId, userId } = req.body;

    if (!messages?.length) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    const reply = await chatWithAI(messages, userContext);

    // Persist to DB if session info provided
    if (userId && sessionId) {
      const lastUser = messages[messages.length - 1];
      await Chat.findOneAndUpdate(
        { userId, sessionId },
        {
          $push: {
            messages: [
              { role: 'user',      content: lastUser.content },
              { role: 'assistant', content: reply },
            ],
          },
        },
        { upsert: true, new: true }
      );
    }

    res.json({ success: true, reply });
  } catch (err) {
    console.error('Chat error:', err.message);
    res.status(500).json({ error: 'Chat failed', details: err.message });
  }
});

// GET /api/chat/history/:userId/:sessionId
router.get('/history/:userId/:sessionId', async (req, res) => {
  try {
    const chat = await Chat.findOne({
      userId:    req.params.userId,
      sessionId: req.params.sessionId,
    });
    res.json({ success: true, messages: chat?.messages || [] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch chat history' });
  }
});

module.exports = router;
