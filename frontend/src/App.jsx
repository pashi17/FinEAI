// src/App.jsx
// Root component — handles routing between pages

import React, { useState } from 'react';
import Sidebar    from './components/Sidebar';
import Dashboard  from './pages/Dashboard';
import StudyPlanner  from './pages/StudyPlanner';
import FinancePlanner from './pages/FinancePlanner';
import GoalPlanner   from './pages/GoalPlanner';
import AIChat        from './pages/AIChat';

const PAGE_META = {
  dashboard: { title: 'Dashboard',     sub: 'Your student life overview' },
  study:     { title: 'Study Planner', sub: 'AI-generated timetables for your exams' },
  finance:   { title: 'Money Planner', sub: 'Smart budgeting and savings advice' },
  goal:      { title: 'Goal Planner',  sub: 'Roadmap to achieve your dreams' },
  chat:      { title: 'AI Assistant',  sub: 'Chat with FinEdu AI in Hinglish or English' },
};

const App = () => {
  const [page, setPage] = useState('dashboard');

  const renderPage = () => {
    switch (page) {
      case 'study':   return <StudyPlanner />;
      case 'finance': return <FinancePlanner />;
      case 'goal':    return <GoalPlanner />;
      case 'chat':    return <AIChat />;
      default:        return <Dashboard setPage={setPage} />;
    }
  };

  const meta = PAGE_META[page] || PAGE_META.dashboard;

  return (
    <div className="app">
      {/* Left sidebar navigation */}
      <Sidebar page={page} setPage={setPage} />

      {/* Main content area */}
      <main className="main">
        {/* Top bar */}
        <div className="topbar">
          <div>
            <div className="page-title">{meta.title}</div>
            <div className="page-subtitle">{meta.sub}</div>
          </div>
          <div className="user-chip">
            <div className="avatar">R</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Rahul Kumar</div>
              <div style={{ fontSize: 11, color: 'var(--text3)' }}>B.Tech CSE, Sem 5</div>
            </div>
          </div>
        </div>

        {/* Page content */}
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
