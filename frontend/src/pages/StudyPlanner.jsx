// src/pages/StudyPlanner.jsx
import React, { useState } from 'react';
import { Badge, LoadingSpinner, ProgressBar } from '../components/UI';
import { generateStudyPlan } from '../utils/api';
import { MOCK_STUDY_PLAN } from '../utils/mockData';

const priorityColor = {
  high: 'var(--accent4)',
  medium: 'var(--accent2)',
  low: 'var(--accent3)',
};

const StudyPlanner = () => {
  const [subjects, setSubjects]       = useState([]);
  const [inputSubject, setInputSubject] = useState('');
  const [examDate, setExamDate]       = useState('');
  const [hours, setHours]             = useState(6);
  const [loading, setLoading]         = useState(false);
  const [plan, setPlan]               = useState(null);
  const [activeDay, setActiveDay]     = useState(0);

  const addSubject = () => {
    const trimmed = inputSubject.trim();
    if (trimmed && !subjects.includes(trimmed)) {
      setSubjects([...subjects, trimmed]);
      setInputSubject('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addSubject();
  };

  const generate = async () => {
    if (!subjects.length || !examDate) return;
    setLoading(true);
    try {
      const res = await generateStudyPlan({ subjects, examDate, hoursPerDay: hours });
      setPlan(res.data?.success ? res.data.plan : MOCK_STUDY_PLAN);
    } catch {
      setPlan(MOCK_STUDY_PLAN); // demo fallback
    }
    setLoading(false);
  };

  // ── Form view ───────────────────────────────────────────────────────────────
  if (!plan) {
    return (
      <div className="fade-in">
        <div className="card" style={{ maxWidth: 620, boxShadow: '0 0 30px rgba(124,92,252,0.1)' }}>
          <h2 style={{ marginBottom: 6 }}>📚 AI Study Planner</h2>
          <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 24 }}>
            Input your exam details and get a smart AI-generated timetable
          </p>

          {/* Subject input */}
          <div className="form-group">
            <label>Add Subjects</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                value={inputSubject}
                onChange={(e) => setInputSubject(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="e.g. DBMS, OS, Networks… then press Enter"
              />
              <button className="btn btn-primary btn-sm" onClick={addSubject}>Add</button>
            </div>
            <div className="tags-container">
              {subjects.map((s) => (
                <div key={s} className="tag">
                  {s}
                  <span
                    className="tag-remove"
                    onClick={() => setSubjects(subjects.filter((x) => x !== s))}
                  >✕</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label>Exam Date</label>
              <input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Study Hours / Day: {hours}h</label>
              <input
                type="range" min="2" max="12" value={hours}
                onChange={(e) => setHours(+e.target.value)}
                style={{ padding: '8px 0' }}
              />
            </div>
          </div>

          <button
            className="btn btn-primary btn-full"
            onClick={generate}
            disabled={loading || !subjects.length || !examDate}
          >
            {loading ? '🤖 Generating…' : '🚀 Generate AI Study Plan'}
          </button>

          {loading && <LoadingSpinner message="Creating your personalized study plan…" />}
        </div>
      </div>
    );
  }

  // ── Plan result view ─────────────────────────────────────────────────────────
  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ marginBottom: 4 }}>📚 Your Study Plan</h2>
          <p style={{ color: 'var(--text2)', fontSize: 14 }}>{plan.summary}</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => { setPlan(null); setActiveDay(0); }}>
          ↩ Regenerate
        </button>
      </div>

      {/* Overview cards */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card card-sm">
          <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
            Subject Split
          </div>
          {plan.subjectBreakdown.map((s) => (
            <div key={s.subject} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13 }}>{s.subject}</span>
                <span style={{ fontSize: 12, color: 'var(--text2)' }}>{s.percentage}%</span>
              </div>
              <ProgressBar value={s.percentage} />
            </div>
          ))}
        </div>

        <div className="card card-sm">
          <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
            Study Tips
          </div>
          {plan.studyTips.map((t, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 13, alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--accent)', fontSize: 10, marginTop: 3 }}>◆</span>
              {t}
            </div>
          ))}
        </div>
      </div>

      {/* Day tabs */}
      <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 12 }}>Day-wise Schedule:</div>
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 16, paddingBottom: 4 }}>
        {plan.dailySchedule.map((d, i) => (
          <button
            key={i}
            className={`btn btn-sm ${activeDay === i ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveDay(i)}
          >
            Day {d.day}
          </button>
        ))}
      </div>

      {/* Active day detail */}
      {plan.dailySchedule[activeDay] && (
        <div className="day-card">
          <div className="day-header">
            <div>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16 }}>
                Day {plan.dailySchedule[activeDay].day}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>
                {plan.dailySchedule[activeDay].totalHours} hours total
              </div>
            </div>
            <Badge type="purple">📅 {plan.dailySchedule[activeDay].date}</Badge>
          </div>

          {plan.dailySchedule[activeDay].tasks.map((t, i) => (
            <div key={i} className="task-row">
              <div className="subject-dot" style={{ background: priorityColor[t.priority] }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{t.subject}</div>
                <div style={{ fontSize: 12, color: 'var(--text2)' }}>{t.topic}</div>
              </div>
              <Badge type={t.priority === 'high' ? 'rose' : t.priority === 'medium' ? 'amber' : 'green'}>
                {t.duration}
              </Badge>
            </div>
          ))}

          <div className="tip-card">💡 {plan.dailySchedule[activeDay].tip}</div>
        </div>
      )}
    </div>
  );
};

export default StudyPlanner;
