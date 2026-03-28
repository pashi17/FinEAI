// src/pages/AIChat.jsx
import React, { useState, useEffect, useRef } from 'react';
import { TypingIndicator } from '../components/UI';
import { sendChatMessage } from '../utils/api';

const QUICK_PROMPTS = [
  'Kal kya padhun?',
  '₹2000 ka best use kya hai?',
  '5 din mein syllabus cover kaise karu?',
  'Part-time income ideas for students',
  'Exam stress kaise khatam karu?',
  'Savings kaise start karu?',
];

const DEMO_REPLY = `Main abhi demo mode mein hun (backend connect karo real responses ke liye).

📚 Study ke liye: Pomodoro technique use karo — 25 min study + 5 min break. Iss se focus badhta hai!

💰 Paise bachane ke liye: Pehle save karo, baad mein kharch karo. Monthly income ka 25% automatically save karo.

🎯 Goals ke liye: Bade goal ko chhote milestones mein toddo. Daily ek chhota step lo!`;

const AIChat = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Namaste! 👋 Main FinEdu AI hun. Study planning, financial advice, ya career goals — kuch bhi poocho. Main yahan hun! 🎯',
    },
  ]);
  const [input, setInput]     = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef             = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (text = input) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', content: trimmed };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setLoading(true);

    try {
      const res = await sendChatMessage({ messages: updated });
      const reply = res.data?.reply || DEMO_REPLY;
      setMessages([...updated, { role: 'assistant', content: reply }]);
    } catch {
      setMessages([...updated, { role: 'assistant', content: DEMO_REPLY }]);
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="fade-in">
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>

        {/* Header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), #f43f5e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
            🤖
          </div>
          <div>
            <div style={{ fontFamily: 'Syne', fontWeight: 700 }}>FinEdu AI Assistant</div>
            <div style={{ fontSize: 12, color: 'var(--accent3)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent3)', display: 'inline-block' }} />
              Online — Powered by Claude AI
            </div>
          </div>
        </div>

        {/* Quick prompts */}
        <div style={{ padding: '12px 20px 8px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 8 }}>Quick questions:</div>
          <div className="quick-prompts">
            {QUICK_PROMPTS.map((p) => (
              <div key={p} className="quick-chip" onClick={() => send(p)}>{p}</div>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.role === 'user' ? 'user' : 'ai'}`}>
              {m.content.split('\n').map((line, j) => (
                <div key={j}>{line || <br />}</div>
              ))}
            </div>
          ))}
          {loading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="chat-input-area">
          <textarea
            className="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Kuch bhi poocho… (Enter to send, Shift+Enter for new line)"
          />
          <button className="btn btn-primary" onClick={() => send()} disabled={!input.trim() || loading}>
            {loading ? '…' : 'Send →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
