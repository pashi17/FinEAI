// src/pages/Dashboard.jsx
import React from 'react';
import { ProgressBar } from '../components/UI';

const stats = [
  { label: 'Study Plans',     value: '3',    change: '+1 this week',  icon: '📚', type: 'purple' },
  { label: 'Monthly Savings', value: '₹750', change: '25% of income', icon: '💰', type: 'amber'  },
  { label: 'Goal Progress',   value: '42%',  change: 'On track 🎯',   icon: '🚀', type: 'green'  },
  { label: 'Days to Exam',    value: '12',   change: 'Stay focused!', icon: '📅', type: 'rose'   },
];

const quickActions = [
  { title: 'Generate Study Plan', desc: 'AI-powered timetable', icon: '📚', page: 'study',   color: 'var(--accent)'  },
  { title: 'Money Planner',       desc: 'Budget & savings',     icon: '💰', page: 'finance', color: 'var(--accent2)' },
  { title: 'Goal Roadmap',        desc: 'Achieve your dreams',  icon: '🎯', page: 'goal',    color: 'var(--accent3)' },
  { title: 'Ask AI',              desc: 'Chat with FinEdu AI',  icon: '🤖', page: 'chat',    color: 'var(--accent4)' },
];

const goals = [
  { name: 'Laptop ₹50,000',  progress: 42, color: 'var(--accent)'  },
  { name: 'DBMS Exam Prep',  progress: 60, color: 'var(--accent3)' },
  { name: 'Monthly Savings', progress: 75, color: 'var(--accent2)' },
];

const Dashboard = ({ setPage }) => (
  <div className="fade-in">
    {/* Hero */}
    <div className="hero-card">
      <div className="hero-bg" />
      <div className="hero-title">Good morning, Rahul! 👋</div>
      <div className="hero-sub">
        Your AI-powered student life planner is ready. What do you want to achieve today?
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button className="btn btn-primary" onClick={() => setPage('chat')}>💬 Ask AI Assistant</button>
        <button className="btn btn-ghost"   onClick={() => setPage('study')}>📚 Study Planner</button>
      </div>
    </div>

    {/* Stats */}
    <div className="grid-4" style={{ marginBottom: 24 }}>
      {stats.map((s) => (
        <div key={s.label} className={`stat-card ${s.type}`}>
          <div className="stat-icon">{s.icon}</div>
          <div className="stat-label">{s.label}</div>
          <div className="stat-value">{s.value}</div>
          <div className="stat-change">{s.change}</div>
        </div>
      ))}
    </div>

    {/* Quick Actions */}
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
      <h2 style={{ fontSize: 18 }}>Quick Actions</h2>
      <span style={{ fontSize: 13, color: 'var(--text3)' }}>AI-powered tools for students</span>
    </div>
    <div className="grid-2" style={{ marginBottom: 24 }}>
      {quickActions.map((a) => (
        <div
          key={a.title}
          className="card"
          style={{ cursor: 'pointer', transition: 'all 0.2s', border: '1px solid var(--border)' }}
          onClick={() => setPage(a.page)}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = a.color)}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
        >
          <div style={{ fontSize: 28, marginBottom: 10 }}>{a.icon}</div>
          <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{a.title}</div>
          <div style={{ fontSize: 13, color: 'var(--text2)' }}>{a.desc}</div>
          <div style={{ marginTop: 14 }}>
            <span style={{ fontSize: 12, color: a.color, fontWeight: 600 }}>Open →</span>
          </div>
        </div>
      ))}
    </div>

    {/* Goal Progress */}
    <div className="card">
      <h3 style={{ marginBottom: 16, fontSize: 15 }}>📊 This Month's Goal Progress</h3>
      {goals.map((g) => (
        <div key={g.name} style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>{g.name}</span>
            <span style={{ fontSize: 13, color: 'var(--text2)' }}>{g.progress}%</span>
          </div>
          <ProgressBar value={g.progress} color={g.color} />
        </div>
      ))}
    </div>
  </div>
);

export default Dashboard;
