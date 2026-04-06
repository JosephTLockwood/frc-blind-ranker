import { STAT_KEYS, STAT_LABELS } from '../data/teams';

// Infer category weights from user's bracket picks
export function inferWeights(picks) {
  const wins = {};
  const losses = {};
  for (const key of STAT_KEYS) {
    wins[key] = 0;
    losses[key] = 0;
  }

  for (const { chosen, rejected } of picks) {
    for (const key of STAT_KEYS) {
      if (chosen.pct[key] > rejected.pct[key]) {
        wins[key]++;
      } else if (chosen.pct[key] < rejected.pct[key]) {
        losses[key]++;
      }
    }
  }

  // Calculate raw weight: win rate per category
  const raw = {};
  for (const key of STAT_KEYS) {
    const total = wins[key] + losses[key];
    raw[key] = total > 0 ? wins[key] / total : 0.5;
  }

  // Normalize so weights sum to 1
  const sum = STAT_KEYS.reduce((s, k) => s + raw[k], 0);
  const weights = {};
  for (const key of STAT_KEYS) {
    weights[key] = sum > 0 ? raw[key] / sum : 1 / STAT_KEYS.length;
  }

  return weights;
}

// Re-rank all teams using inferred weights
export function personalizedRanking(allTeams, weights) {
  return [...allTeams]
    .map(t => ({
      ...t,
      personalComposite: STAT_KEYS.reduce((sum, k) => sum + weights[k] * t.pct[k], 0),
    }))
    .sort((a, b) => b.personalComposite - a.personalComposite)
    .map((t, i) => ({ ...t, personalRank: i + 1 }));
}

const PROFILES = [
  { key: 'auto', label: 'Auto Strategist', description: 'You prioritize autonomous scoring above all else.' },
  { key: 'steadyScoring', label: 'Consistency King', description: 'You value reliable, steady teleop performance.' },
  { key: 'clutchFactor', label: 'Clutch Chaser', description: 'You love teams that deliver in crunch time.' },
  { key: 'climb', label: 'Tower Master', description: 'Endgame climbing ability is what catches your eye.' },
];

// Determine scout profile based on dominant weight
export function getScoutProfile(weights) {
  const sorted = STAT_KEYS
    .map(k => ({ key: k, weight: weights[k] }))
    .sort((a, b) => b.weight - a.weight);

  const top = sorted[0];
  const second = sorted[1];

  // If top two are within 5% of each other, call it balanced
  if (top.weight - second.weight < 0.05) {
    return {
      label: 'Balanced Scout',
      description: 'You evaluate teams holistically — no single stat dominates your picks.',
      weights: sorted,
    };
  }

  const profile = PROFILES.find(p => p.key === top.key);
  return {
    label: profile.label,
    description: profile.description,
    weights: sorted,
  };
}
