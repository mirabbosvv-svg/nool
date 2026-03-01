import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeMood, predictTrend } from '../src/moodAnalysis.js';

test('analyzeMood returns positive for optimistic text and high score', () => {
  const result = analyzeMood('I feel happy and motivated today', 9);
  assert.equal(result.label, 'positive');
});

test('analyzeMood returns low for negative text and low score', () => {
  const result = analyzeMood('I am sad and overwhelmed', 2);
  assert.equal(result.label, 'low');
});

test('predictTrend classifies trajectory', () => {
  assert.equal(predictTrend([3, 4, 5, 7]), 'improving');
  assert.equal(predictTrend([7, 6, 5, 4]), 'declining');
  assert.equal(predictTrend([6, 6, 5, 6]), 'stable');
});
