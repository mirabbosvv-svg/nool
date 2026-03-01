import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { analyzeMood, predictTrend } from './src/moodAnalysis.js';

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const moodLogs = [];
const goals = [
  { name: 'Meditation', completed: false },
  { name: 'Sleep 8 hours', completed: false },
  { name: '20 min movement', completed: false }
];

app.get('/api/dashboard', (_req, res) => {
  const scores = moodLogs.map((m) => m.score);
  res.json({
    moodLogs,
    goals,
    trend: predictTrend(scores),
    quote: 'Small daily steps create powerful change.'
  });
});

app.post('/api/mood', (req, res) => {
  const { moodText, score = 5, date = new Date().toISOString().slice(0, 10) } = req.body;
  const analysis = analyzeMood(moodText, score);
  const entry = { date, moodText, score: Number(score), ...analysis };
  moodLogs.push(entry);
  res.json(entry);
});

app.post('/api/goals/:name/toggle', (req, res) => {
  const goal = goals.find((g) => g.name === req.params.name);
  if (!goal) return res.status(404).json({ error: 'Goal not found' });
  goal.completed = !goal.completed;
  return res.json(goal);
});

app.use(express.static(path.join(__dirname, 'public')));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`MindBoost running at http://localhost:${port}`);
});
