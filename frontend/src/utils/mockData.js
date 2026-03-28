// src/utils/mockData.js
// Demo data shown when backend is not connected

export const MOCK_STUDY_PLAN = {
  summary: "Focused 7-day plan covering DBMS and OS with smart distribution",
  dailySchedule: [
    {
      day: 1, date: "Day 1", totalHours: 6,
      tip: "Start fresh! First day sets the tone 🚀",
      tasks: [
        { subject: "DBMS", topic: "ER Model & Normalization", duration: "3 hours", priority: "high" },
        { subject: "OS",   topic: "Process Management",       duration: "2 hours", priority: "high" },
        { subject: "Revision", topic: "Quick notes review",   duration: "1 hour",  priority: "medium" },
      ],
    },
    {
      day: 2, date: "Day 2", totalHours: 6,
      tip: "Consistency beats intensity 💪",
      tasks: [
        { subject: "DBMS", topic: "SQL Queries & Joins",    duration: "3 hours", priority: "high" },
        { subject: "OS",   topic: "Memory Management",      duration: "3 hours", priority: "high" },
      ],
    },
    {
      day: 3, date: "Day 3", totalHours: 5,
      tip: "Take breaks every 45 mins ⏱️",
      tasks: [
        { subject: "DBMS", topic: "Transactions & Concurrency", duration: "2.5 hours", priority: "medium" },
        { subject: "OS",   topic: "File Systems",               duration: "2.5 hours", priority: "medium" },
      ],
    },
  ],
  subjectBreakdown: [
    { subject: "DBMS", totalDays: 4, percentage: 55 },
    { subject: "OS",   totalDays: 3, percentage: 45 },
  ],
  weeklyGoals: ["Complete all DBMS chapters", "Practice 50 OS MCQs", "Revise all topics once"],
  studyTips: ["Use Pomodoro technique", "Make short notes after each topic", "Practice past papers daily"],
};

export const MOCK_FINANCE_PLAN = {
  summary: "Balanced budget for ₹3000/month with 25% savings target",
  budgetBreakdown: [
    { category: "Food & Mess",    recommended: 900, percentage: 30, tips: "Cook occasionally, avoid daily outside food" },
    { category: "Transport",      recommended: 300, percentage: 10, tips: "Use public transport, avoid autos" },
    { category: "Study Material", recommended: 300, percentage: 10, tips: "Prefer PDFs over books" },
    { category: "Personal",       recommended: 450, percentage: 15, tips: "Track small expenses" },
    { category: "Emergency Fund", recommended: 300, percentage: 10, tips: "Keep untouched" },
    { category: "Savings",        recommended: 750, percentage: 25, tips: "Transfer on 1st of month" },
  ],
  savingsTarget: { monthly: 750, achievable: true, timeToGoal: "8 months" },
  cutCostSuggestions: [
    "Cancel unused subscriptions",
    "Cook 3 meals/week instead of buying",
    "Use college library instead of buying books",
  ],
  earnMoreIdeas: [
    "Freelance on Fiverr/Internshala",
    "Tuition to junior students",
    "Part-time remote internship",
  ],
  dailyBudget: 100,
  healthScore: 72,
};

export const MOCK_GOAL_PLAN = {
  feasibility: "moderate",
  monthlySavingRequired: 8334,
  milestones: [
    { month: 1, target: 8334,  action: "Cut non-essential expenses, start saving immediately", checkpoint: "Verify ₹8334 in savings account" },
    { month: 2, target: 16668, action: "Look for part-time income source",                     checkpoint: "₹16,668 saved + income source found" },
    { month: 3, target: 25002, action: "Halfway mark! Consider EMI option if needed",           checkpoint: "Evaluate if target is on track" },
    { month: 6, target: 50000, action: "Purchase laptop during sale season for discount",       checkpoint: "Goal achieved! 🎉" },
  ],
  strategies: [
    { type: "save", title: "Zero Wastage Month",     description: "Track every rupee for 30 days",                    impact: "₹500-800/month" },
    { type: "earn", title: "Internshala Part-time",  description: "Apply for ₹3000-5000 remote internships",          impact: "₹3000-5000/month" },
    { type: "both", title: "Tutoring Juniors",        description: "Teach 2-3 students ₹500/session",                 impact: "₹2000-4000/month" },
  ],
  motivationQuote: "Every ₹100 saved today is ₹100 closer to your goal. Small steps daily! 🎯",
  successProbability: 65,
  alternativePlan: "Consider 9-month timeline or explore No-Cost EMI options on Flipkart/Amazon",
};
