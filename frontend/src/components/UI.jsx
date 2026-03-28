// src/components/UI.jsx
// Reusable UI building blocks

import React from 'react';

// ── Badge ────────────────────────────────────────────────────────────────────
export const Badge = ({ children, type = 'purple' }) => (
  <span className={`badge badge-${type}`}>{children}</span>
);

// ── Progress Bar ─────────────────────────────────────────────────────────────
export const ProgressBar = ({ value, color = 'var(--accent)' }) => (
  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${Math.min(value, 100)}%`, background: color }}
    />
  </div>
);

// ── Loading Spinner ───────────────────────────────────────────────────────────
export const LoadingSpinner = ({ message = 'AI is thinking...' }) => (
  <div className="loading-state">
    <div className="spinner" />
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: 'Syne', fontWeight: 700 }}>{message}</div>
      <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 4 }}>
        Using Claude AI to generate your plan
      </div>
    </div>
  </div>
);

// ── Typing Indicator ──────────────────────────────────────────────────────────
export const TypingIndicator = () => (
  <div className="chat-bubble ai">
    <div className="typing">
      <span /><span /><span />
    </div>
  </div>
);
