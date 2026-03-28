// src/pages/FinancePlanner.jsx
import React, { useState } from 'react';
import { Badge, LoadingSpinner, ProgressBar } from '../components/UI';
import { generateFinancePlan } from '../utils/api';
import { MOCK_FINANCE_PLAN } from '../utils/mockData';

const COLORS = ['var(--accent)', 'var(--accent2)', 'var(--accent3)', 'var(--accent4)', '#8b5cf6', '#06b6d4'];

const FinancePlanner = () => {
  const [income, setIncome]         = useState('');
  const [savingGoal, setSavingGoal] = useState('');
  const [expenses, setExpenses]     = useState({ food: '', transport: '', entertainment: '' });
  const [loading, setLoading]       = useState(false);
  const [plan, setPlan]             = useState(null);

  const setExpense = (key, val) => setExpenses({ ...expenses, [key]: val });

  const generate = async () => {
    if (!income) return;
    setLoading(true);
    try {
      const res = await generateFinancePlan({ income: +income, expenses, savingGoal: +savingGoal });
      setPlan(res.data?.success ? res.data.plan : MOCK_FINANCE_PLAN);
    } catch {
      setPlan(MOCK_FINANCE_PLAN);
    }
    setLoading(false);
  };

  // ── Form ─────────────────────────────────────────────────────────────────────
  if (!plan) {
    return (
      <div className="fade-in">
        <div className="card" style={{ maxWidth: 620 }}>
          <h2 style={{ marginBottom: 6 }}>💰 Money Planner</h2>
          <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 24 }}>
            Enter your income and expenses to get an AI financial plan
          </p>

          <div className="grid-2">
            <div className="form-group">
              <label>Monthly Income (₹)</label>
              <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="e.g. 3000" />
            </div>
            <div className="form-group">
              <label>Savings Goal (₹)</label>
              <input type="number" value={savingGoal} onChange={(e) => setSavingGoal(e.target.value)} placeholder="e.g. 10000" />
            </div>
          </div>

          <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 12 }}>
            Current Monthly Expenses (optional):
          </div>
          <div className="grid-3">
            {Object.entries(expenses).map(([key, val]) => (
              <div className="form-group" key={key}>
                <label>{key.charAt(0).toUpperCase() + key.slice(1)} (₹)</label>
                <input type="number" value={val} onChange={(e) => setExpense(key, e.target.value)} placeholder="0" />
              </div>
            ))}
          </div>

          <button className="btn btn-amber btn-full" onClick={generate} disabled={loading || !income}>
            {loading ? '🤖 Analyzing…' : '💡 Generate Finance Plan'}
          </button>
          {loading && <LoadingSpinner message="Analyzing your finances…" />}
        </div>
      </div>
    );
  }

  // ── Result ───────────────────────────────────────────────────────────────────
  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ marginBottom: 4 }}>💰 Your Finance Plan</h2>
          <p style={{ color: 'var(--text2)', fontSize: 14 }}>{plan.summary}</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => setPlan(null)}>↩ Redo</button>
      </div>

      {/* Score + Savings */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card card-sm">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Budget Health Score</div>
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 28, color: plan.healthScore > 60 ? 'var(--accent3)' : 'var(--accent4)' }}>
              {plan.healthScore}/100
            </div>
          </div>
          <ProgressBar value={plan.healthScore} color={plan.healthScore > 60 ? 'var(--accent3)' : 'var(--accent4)'} />
          <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>Daily Budget</div>
            <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 22, color: 'var(--accent2)' }}>
              ₹{plan.dailyBudget}
            </div>
          </div>
        </div>

        <div className="card card-sm">
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Monthly Savings Target</div>
          <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 28, color: 'var(--accent3)', marginBottom: 6 }}>
            ₹{plan.savingsTarget.monthly}
          </div>
          <Badge type={plan.savingsTarget.achievable ? 'green' : 'rose'}>
            {plan.savingsTarget.achievable ? '✓ Achievable' : '⚠ Challenging'}
          </Badge>
          <div style={{ fontSize: 13, color: 'var(--text2)', marginTop: 8 }}>
            Goal in: {plan.savingsTarget.timeToGoal}
          </div>
        </div>
      </div>

      {/* Budget Breakdown */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 16, fontSize: 15 }}>Budget Breakdown</h3>
        {plan.budgetBreakdown.map((b, i) => (
          <div key={b.category} className="expense-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i % COLORS.length] }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{b.category}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{b.tips}</div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16 }}>₹{b.recommended}</div>
              <div style={{ fontSize: 11, color: 'var(--text3)' }}>{b.percentage}%</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="grid-2">
        <div className="card card-sm">
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>✂️ Cut Costs</div>
          {plan.cutCostSuggestions.map((s, i) => (
            <div key={i} style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 8, display: 'flex', gap: 8 }}>
              <span style={{ color: 'var(--accent3)' }}>↓</span>{s}
            </div>
          ))}
        </div>
        <div className="card card-sm">
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>💡 Earn More Ideas</div>
          {plan.earnMoreIdeas.map((s, i) => (
            <div key={i} style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 8, display: 'flex', gap: 8 }}>
              <span style={{ color: 'var(--accent2)' }}>↑</span>{s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FinancePlanner;
