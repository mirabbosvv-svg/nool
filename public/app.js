const moodSlider = document.getElementById('moodSlider');
const moodValue = document.getElementById('moodValue');
const moodText = document.getElementById('moodText');
const analyzeBtn = document.getElementById('analyzeBtn');
const aiResponse = document.getElementById('aiResponse');
const goalsList = document.getElementById('goalsList');
const progressBar = document.getElementById('progressBar');
const streakText = document.getElementById('streakText');
const quoteCard = document.getElementById('quoteCard');
const breathingCircle = document.getElementById('breathingCircle');

aSync();

moodSlider.addEventListener('input', () => {
  moodValue.textContent = moodSlider.value;
});

analyzeBtn.addEventListener('click', async () => {
  const payload = { score: Number(moodSlider.value), moodText: moodText.value.trim() };
  const res = await fetch('/api/mood', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  aiResponse.classList.remove('hidden');
  aiResponse.innerHTML = `<strong>Detected mood:</strong> ${data.label}<br /><strong>Advice:</strong> ${data.advice}`;
  aSync();
});

document.getElementById('startBreathing').addEventListener('click', () => {
  breathingCircle.classList.add('active');
});

document.getElementById('stopBreathing').addEventListener('click', () => {
  breathingCircle.classList.remove('active');
});

async function toggleGoal(name) {
  await fetch(`/api/goals/${encodeURIComponent(name)}/toggle`, { method: 'POST' });
  aSync();
}

async function aSync() {
  const res = await fetch('/api/dashboard');
  const data = await res.json();
  quoteCard.textContent = data.quote;

  goalsList.innerHTML = '';
  data.goals.forEach((goal) => {
    const li = document.createElement('li');
    li.innerHTML = `<label><input type="checkbox" ${goal.completed ? 'checked' : ''}/> ${goal.name}</label>`;
    li.querySelector('input').addEventListener('change', () => toggleGoal(goal.name));
    goalsList.appendChild(li);
  });

  const done = data.goals.filter((g) => g.completed).length;
  const total = data.goals.length;
  progressBar.style.width = `${(done / total) * 100}%`;
  streakText.textContent = `${done}/${total} completed • Trend: ${data.trend}`;
}
