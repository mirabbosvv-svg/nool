const POSITIVE_WORDS = [
  'happy', 'great', 'good', 'excited', 'grateful', 'calm', 'proud', 'motivated', 'better', 'hopeful'
];

const NEGATIVE_WORDS = [
  'sad', 'anxious', 'stressed', 'tired', 'angry', 'overwhelmed', 'lonely', 'down', 'bad', 'worried'
];

export function analyzeMood(text, score = 5) {
  const cleaned = (text || '').toLowerCase();
  const positiveHits = POSITIVE_WORDS.filter((w) => cleaned.includes(w)).length;
  const negativeHits = NEGATIVE_WORDS.filter((w) => cleaned.includes(w)).length;
  const normalizedScore = Number.isFinite(score) ? Math.max(1, Math.min(10, Number(score))) : 5;

  const sentiment = positiveHits - negativeHits + (normalizedScore - 5) / 2;

  if (sentiment >= 2) {
    return {
      label: 'positive',
      advice: 'You are doing well. Keep momentum with one meaningful goal and a short gratitude note.'
    };
  }

  if (sentiment <= -2) {
    return {
      label: 'low',
      advice: 'Take a 2-minute breathing break, drink water, and message someone you trust for support.'
    };
  }

  return {
    label: 'neutral',
    advice: 'Try a brief mindfulness check-in and pick one small task to build confidence today.'
  };
}

export function predictTrend(recentScores = []) {
  if (!recentScores.length) return 'insufficient-data';
  const nums = recentScores.map((n) => Math.max(1, Math.min(10, Number(n) || 5)));
  const first = nums[0];
  const last = nums[nums.length - 1];
  const diff = last - first;

  if (diff >= 2) return 'improving';
  if (diff <= -2) return 'declining';
  return 'stable';
}
