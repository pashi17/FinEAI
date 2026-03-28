// services/aiService.js
// Central module for all Claude AI calls

const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── Helper ────────────────────────────────────────────────────────────────────
const callClaude = async (systemPrompt, userPrompt, maxTokens = 2000) => {
  const response = await client.messages.create({
    model:      'claude-opus-4-5',
    max_tokens: maxTokens,
    system:     systemPrompt,
    messages:   [{ role: 'user', content: userPrompt }],
  });
  return response.content[0].text;
};

const parseJSON = (raw) => {
  // Strip markdown code fences if present
  const clean = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
};

// ── Study Plan ────────────────────────────────────────────────────────────────
const generateStudyPlan = async ({ subjects, examDate, hoursPerDay }) => {
  const daysLeft = Math.max(
    1,
    Math.ceil((new Date(examDate) - new Date()) / (1000 * 60 * 60 * 24))
  );

  const system = `You are an expert academic coach for Indian college students.
You create practical, motivating, and achievable study plans.
IMPORTANT: Return ONLY valid JSON — no markdown, no explanation.`;

  const user = `Create a detailed study plan:
- Subjects: ${subjects.join(', ')}
- Days until exam: ${daysLeft}
- Study hours per day: ${hoursPerDay}

Return this exact JSON shape:
{
  "summary": "one-line overview",
  "dailySchedule": [
    {
      "day": 1,
      "date": "Day 1",
      "totalHours": <number>,
      "tip": "motivational tip",
      "tasks": [
        { "subject": "...", "topic": "...", "duration": "X hours", "priority": "high|medium|low" }
      ]
    }
  ],
  "subjectBreakdown": [
    { "subject": "...", "totalDays": <number>, "percentage": <number> }
  ],
  "weeklyGoals": ["goal1", "goal2", "goal3"],
  "studyTips": ["tip1", "tip2", "tip3"]
}`;

  const raw = await callClaude(system, user);
  return parseJSON(raw);
};

// ── Finance Plan ──────────────────────────────────────────────────────────────
const generateFinancePlan = async ({ income, expenses, savingGoal }) => {
  const system = `You are a financial advisor for Indian college students with limited incomes.
Be practical, empathetic, and realistic.
IMPORTANT: Return ONLY valid JSON — no markdown, no explanation.`;

  const user = `Create a financial plan:
- Monthly income: ₹${income}
- Current expenses: ${JSON.stringify(expenses)}
- Saving goal: ₹${savingGoal || 'Not specified'}

Return this exact JSON shape:
{
  "summary": "one-line overview",
  "budgetBreakdown": [
    { "category": "...", "recommended": <number>, "percentage": <number>, "tips": "advice" }
  ],
  "savingsTarget": { "monthly": <number>, "achievable": <boolean>, "timeToGoal": "X months" },
  "cutCostSuggestions": ["suggestion1", "suggestion2", "suggestion3"],
  "earnMoreIdeas": ["idea1", "idea2", "idea3"],
  "dailyBudget": <number>,
  "healthScore": <number 0-100>
}`;

  const raw = await callClaude(system, user);
  return parseJSON(raw);
};

// ── Goal Plan ─────────────────────────────────────────────────────────────────
const generateGoalPlan = async ({ goalName, targetAmount, months, income }) => {
  const system = `You are a goal achievement coach for Indian students.
Help students reach financial and study goals with practical roadmaps.
IMPORTANT: Return ONLY valid JSON — no markdown, no explanation.`;

  const user = `Create a goal roadmap:
- Goal: ${goalName}
- Target amount: ₹${targetAmount}
- Timeframe: ${months} months
- Monthly income: ₹${income}

Return this exact JSON shape:
{
  "feasibility": "easy|moderate|challenging",
  "monthlySavingRequired": <number>,
  "milestones": [
    { "month": <number>, "target": <number>, "action": "...", "checkpoint": "..." }
  ],
  "strategies": [
    { "type": "save|earn|both", "title": "...", "description": "...", "impact": "₹X/month" }
  ],
  "motivationQuote": "inspiring quote",
  "successProbability": <number 0-100>,
  "alternativePlan": "backup suggestion if timeline is tight"
}`;

  const raw = await callClaude(system, user);
  return parseJSON(raw);
};

// ── Chat ──────────────────────────────────────────────────────────────────────
const chatWithAI = async (messages, userContext = {}) => {
  const system = `You are FinEdu AI, a friendly assistant for Indian college students.
You help with study planning, financial management, and goal achievement.
You understand Indian context: limited budgets (₹1000–5000/month), exams like GATE/semester exams, hostel life.
You can speak in Hinglish (Hindi + English mix) when the user does.
Keep responses concise, practical, and motivating. End with one actionable next step.
User context: ${JSON.stringify(userContext)}`;

  const formatted = messages.map((m) => ({ role: m.role, content: m.content }));

  const response = await client.messages.create({
    model:      'claude-opus-4-5',
    max_tokens: 800,
    system,
    messages:   formatted,
  });

  return response.content[0].text;
};

module.exports = { generateStudyPlan, generateFinancePlan, generateGoalPlan, chatWithAI };
