// src/pages/GoalPlanner.jsx
import React, { useState } from 'react';
import { Badge, LoadingSpinner } from '../components/UI';
import { generateGoalPlan } from '../utils/api';
import { MOCK_GOAL_PLAN } from '../utils/mockData';

const feasibilityColor = {
  easy: 'var(--accent3)',
  moderate: 'var(--accent2)',
  challenging: 'var(--accent4)',
};

const GoalPlanner = () => {
  const [form, setForm]     = useState({ goalName: '', targetAmount: '', months: '', income: '' });
  const [loading, setLoading] = useState(false);
  const [plan, setPlan]     = useState(null);

  const setField = (key, val) => setForm({ ...form, [key]: val });

  const generate = async () => {
    if (!form.goalName || !form.targetAmount || !form.months || !form.income) return;
    setLoading(true);
    try {
      const res = await generateGoalPlan({
        goalName: form.goalName,
        targetAmount: +form.targetAmount,
        months: +form.months,
        income: +form.income,
      });
      setPlan(res.data?.success ? res.data.plan : MOCK_GOAL_PLAN);
    } catch {
      setPlan(MOCK_GOAL_PLAN);
    }
    setLoading(false);
  };

  const isValid = form.goalName && form.targetAmount && form.months && form.income;

  // ── Form ─────────────────────────────────────────────────────────────────────
  if (!plan) {
    return (
      <div className="fade-in">
        <div className="card" style={{ maxWidth: 620 }}>
          <h2 style={{ marginBottom: 6 }}>🎯 Goal Planner</h2>
          <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 24 }}>
            Tell AI your goal and get a step-by-step achievement roadmap
          </p>

          <div className="form-group">
            <label>What's your goal?</label>
            <input
              value={form.goalName}
              onChange={(e) => setField('goalName', e.target.value)}
              placeholder="e.g. Buy a laptop, Pay semester fees, Travel trip…"
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label>Target Amount (₹)</label>
              <input type="number" value={form.targetAmount} onChange={(e) => setField('targetAmount', e.target.value)} placeholder="50000" />
            </div>
            <div className="form-group">
              <label>Timeframe (months)</label>
              <input type="number" value={form.months} onChange={(e) => setField('months', e.target.value)} placeholder="6" />
            </div>
          </div>

          <div className="form-group">
            <label>Your Monthly Income (₹)</label>
            <input type="number" value={form.income} onChange={(e) => setField('income', e.target.value)} placeholder="3000" />
          </div>

          <button className="btn btn-green btn-full" onClick={generate} disabled={loading || !isValid}>
            {loading ? '🤖 Planning…' : '🎯 Generate Goal Roadmap'}
          </button>
          {loading && <LoadingSpinner message="Building your goal roadmap…" />}
        </div>
      </div>
    );
  }

  // ── Result ───────────────────────────────────────────────────────────────────
  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2>🎯 Goal Roadmap</h2>
        <button className="btn btn-ghost btn-sm" onClick={() => setPlan(null)}>↩ New Goal</button>
      </div>

      {/* KPIs */}
      <div className="grid-3" style={{ marginBottom: 20 }}>
        {[
          { label: 'Feasibility',   value: plan.feasibility.charAt(0).toUpperCase() + plan.feasibility.slice(1), color: feasibilityColor[plan.feasibility] },
          { label: 'Save / Month',  value: `₹${plan.monthlySavingRequired.toLocaleString()}`,                    color: 'var(--accent2)' },
          { label: 'Success Rate',  value: `${plan.successProbability}%`,                                        color: 'var(--accent3)' },
        ].map((k) => (
          <div key={k.label} className="card card-sm">
            <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{k.label}</div>
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 20, color: k.color, marginTop: 4 }}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Milestones */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 14, fontSize: 15 }}>📍 Monthly Milestones</h3>
        {plan.milestones.map((m) => (
          <div key={m.month} className="milestone">
            <div className="milestone-num">{m.month}</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
                Month {m.month} — ₹{m.target.toLocaleString()}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text2)' }}>{m.action}</div>
              <div style={{ fontSize: 11, color: 'var(--accent3)', marginTop: 4 }}>✓ {m.checkpoint}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Strategies */}
      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 14, fontSize: 15 }}>💡 Strategies</h3>
        {plan.strategies.map((s, i) => (
          <div key={i} style={{ background: 'var(--surface2)', borderRadius: 10, padding: 14, marginBottom: 10, border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{s.title}</div>
              <Badge type={s.type === 'earn' ? 'green' : s.type === 'save' ? 'amber' : 'purple'}>{s.impact}</Badge>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>{s.description}</div>
          </div>
        ))}
      </div>

      {/* Motivation */}
      <div style={{ background: 'rgba(124,92,252,0.08)', border: '1px solid rgba(124,92,252,0.2)', borderRadius: 12, padding: 16 }}>
        <div style={{ fontSize: 13, color: 'var(--text2)', fontStyle: 'italic' }}>"{plan.motivationQuote}"</div>
      </div>

      {plan.alternativePlan && (
        <div style={{ marginTop: 12, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 10, padding: 12, fontSize: 13, color: 'var(--text2)' }}>
          💡 Alternative: {plan.alternativePlan}
        </div>
      )}
    </div>
  );
};

export default GoalPlanner;
