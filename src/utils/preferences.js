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

const PROFILE_GAP = 0.03;

const PROFILES = [
  { key: 'auto', label: 'Auto Strategist', description: 'You prioritize autonomous scoring above all else.' },
  { key: 'steadyScoring', label: 'Consistency King', description: 'You value reliable, steady teleop performance.' },
  { key: 'clutchFactor', label: 'Clutch Chaser', description: 'You love teams that deliver in crunch time.' },
  { key: 'driverIQ', label: 'Mastermind', description: 'You value skilled driving — transition scoring without relying on opponent fouls.' },
];

const COMBO_PROFILES = {
  'auto+steadyScoring':         { label: 'Steady Starter',       description: 'You like teams that are reliable from autonomous through teleop.' },
  'auto+clutchFactor':          { label: 'Full Send',            description: 'You trust teams that dominate early and close strong.' },
  'auto+driverIQ':              { label: 'Autonomous Authority', description: 'You want smart teams that start strong.' },
  'clutchFactor+steadyScoring': { label: 'Endurance Expert',     description: 'You value teams that perform all match long.' },
  'driverIQ+steadyScoring':     { label: 'Fundamentals First',   description: 'You appreciate solid, skilled gameplay.' },
  'clutchFactor+driverIQ':      { label: 'X-Factor Scout',       description: 'You hunt for teams with the intangible quality that wins matches.' },
};

function comboKey(keyA, keyB) {
  return [keyA, keyB].sort().join('+');
}

// Determine scout profile based on dominant weight(s)
export function getScoutProfile(weights) {
  const sorted = STAT_KEYS
    .map(k => ({ key: k, weight: weights[k] }))
    .sort((a, b) => b.weight - a.weight);

  const gap12 = sorted[0].weight - sorted[1].weight;
  const gap23 = sorted[1].weight - sorted[2].weight;

  // Single stat clearly dominant
  if (gap12 > PROFILE_GAP) {
    const profile = PROFILES.find(p => p.key === sorted[0].key);
    return { label: profile.label, description: profile.description, weights: sorted };
  }

  // Top two stats form a cluster above the rest
  if (gap23 > PROFILE_GAP) {
    const combo = COMBO_PROFILES[comboKey(sorted[0].key, sorted[1].key)];
    return { label: combo.label, description: combo.description, weights: sorted };
  }

  // Truly balanced
  return {
    label: 'Balanced Scout',
    description: 'You evaluate teams holistically — no single stat dominates your picks.',
    weights: sorted,
  };
}
