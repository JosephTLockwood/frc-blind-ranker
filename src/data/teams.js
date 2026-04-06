// 2026 FRC MIMAS Season - 40 teams with blind percentage-based ratings
// Percentages computed from team_stats_2026mimas.csv using min-max scaling

// Raw CSV data embedded as objects
const RAW_DATA = [
  { team: 2137, totalPoints: 216.09, totalAutoPoints: 59.59, hubSecondActiveShift: 40.35, endgameFuel: 51.99, endgameTower: 0.43, hubTransitionFuel: 4.36, foulPoints: -0.29 },
  { team: 7166, totalPoints: 192.99, totalAutoPoints: 30.43, hubSecondActiveShift: 38.32, endgameFuel: 50.27, endgameTower: 0.25, hubTransitionFuel: 16.88, foulPoints: 5.12 },
  { team: 5712, totalPoints: 188.66, totalAutoPoints: 35.10, hubSecondActiveShift: 46.93, endgameFuel: 42.36, endgameTower: 0.41, hubTransitionFuel: 12.81, foulPoints: -0.58 },
  { team: 8608, totalPoints: 148.65, totalAutoPoints: 16.51, hubSecondActiveShift: 27.34, endgameFuel: 36.93, endgameTower: 2.45, hubTransitionFuel: 2.60, foulPoints: 1.47 },
  { team: 7056, totalPoints: 113.09, totalAutoPoints: 21.02, hubSecondActiveShift: 29.13, endgameFuel: 32.41, endgameTower: -0.05, hubTransitionFuel: 1.79, foulPoints: -0.43 },
  { team: 3707, totalPoints: 92.78, totalAutoPoints: 13.29, hubSecondActiveShift: 28.01, endgameFuel: 13.54, endgameTower: -0.28, hubTransitionFuel: 3.39, foulPoints: 0.28 },
  { team: 910, totalPoints: 87.09, totalAutoPoints: 11.15, hubSecondActiveShift: 21.73, endgameFuel: 18.57, endgameTower: -0.04, hubTransitionFuel: 5.44, foulPoints: -0.85 },
  { team: 4327, totalPoints: 83.86, totalAutoPoints: 12.05, hubSecondActiveShift: 17.29, endgameFuel: 26.02, endgameTower: -0.06, hubTransitionFuel: 7.26, foulPoints: 0.85 },
  { team: 6078, totalPoints: 67.15, totalAutoPoints: 7.50, hubSecondActiveShift: 21.88, endgameFuel: 15.92, endgameTower: -0.22, hubTransitionFuel: 2.99, foulPoints: 0.57 },
  { team: 7226, totalPoints: 61.33, totalAutoPoints: 6.38, hubSecondActiveShift: 16.78, endgameFuel: 9.36, endgameTower: -0.57, hubTransitionFuel: -1.11, foulPoints: 1.43 },
  { team: 8179, totalPoints: 59.82, totalAutoPoints: 13.92, hubSecondActiveShift: 17.35, endgameFuel: 9.49, endgameTower: 0.27, hubTransitionFuel: 3.53, foulPoints: 0.52 },
  { team: 5674, totalPoints: 57.80, totalAutoPoints: 9.75, hubSecondActiveShift: 14.19, endgameFuel: 13.39, endgameTower: 3.90, hubTransitionFuel: 0.09, foulPoints: 2.75 },
  { team: 9255, totalPoints: 49.19, totalAutoPoints: 10.07, hubSecondActiveShift: 8.02, endgameFuel: 12.19, endgameTower: 0.83, hubTransitionFuel: -0.02, foulPoints: 1.24 },
  { team: 5926, totalPoints: 48.84, totalAutoPoints: 9.66, hubSecondActiveShift: 15.73, endgameFuel: 13.97, endgameTower: 0.21, hubTransitionFuel: -0.79, foulPoints: 0.76 },
  { team: 9312, totalPoints: 44.71, totalAutoPoints: 18.02, hubSecondActiveShift: 8.66, endgameFuel: 5.57, endgameTower: 0.25, hubTransitionFuel: 0.82, foulPoints: 0.40 },
  { team: 6085, totalPoints: 37.55, totalAutoPoints: 14.27, hubSecondActiveShift: 7.00, endgameFuel: 0.82, endgameTower: 2.72, hubTransitionFuel: 1.26, foulPoints: 0.28 },
  { team: 8424, totalPoints: 37.34, totalAutoPoints: 7.20, hubSecondActiveShift: 6.30, endgameFuel: 9.01, endgameTower: 0.44, hubTransitionFuel: 6.75, foulPoints: -1.21 },
  { team: 3655, totalPoints: 35.55, totalAutoPoints: 10.87, hubSecondActiveShift: 3.61, endgameFuel: 11.60, endgameTower: -0.60, hubTransitionFuel: -0.39, foulPoints: 2.22 },
  { team: 11503, totalPoints: 34.67, totalAutoPoints: 8.01, hubSecondActiveShift: 6.73, endgameFuel: 7.69, endgameTower: -0.15, hubTransitionFuel: 3.09, foulPoints: 5.47 },
  { team: 10606, totalPoints: 25.96, totalAutoPoints: 10.21, hubSecondActiveShift: 1.26, endgameFuel: 10.82, endgameTower: -0.46, hubTransitionFuel: 2.01, foulPoints: 2.93 },
  { team: 1940, totalPoints: 23.69, totalAutoPoints: 1.38, hubSecondActiveShift: 11.62, endgameFuel: 3.56, endgameTower: -0.30, hubTransitionFuel: 3.95, foulPoints: -1.75 },
  { team: 4776, totalPoints: 23.02, totalAutoPoints: 5.70, hubSecondActiveShift: 0.78, endgameFuel: 10.34, endgameTower: 0.79, hubTransitionFuel: 0.98, foulPoints: 0.41 },
  { team: 7289, totalPoints: 21.01, totalAutoPoints: 11.04, hubSecondActiveShift: -0.10, endgameFuel: 12.07, endgameTower: -0.58, hubTransitionFuel: 0.50, foulPoints: 0.40 },
  { team: 10577, totalPoints: 20.17, totalAutoPoints: 8.66, hubSecondActiveShift: 5.19, endgameFuel: 3.61, endgameTower: -0.79, hubTransitionFuel: 0.55, foulPoints: -1.00 },
  { team: 9251, totalPoints: 18.97, totalAutoPoints: 5.14, hubSecondActiveShift: 0.66, endgameFuel: 3.64, endgameTower: -0.07, hubTransitionFuel: 1.05, foulPoints: 2.70 },
  { team: 1504, totalPoints: 18.46, totalAutoPoints: 11.98, hubSecondActiveShift: 5.37, endgameFuel: -1.10, endgameTower: 0.44, hubTransitionFuel: -1.06, foulPoints: -0.29 },
  { team: 11490, totalPoints: 17.06, totalAutoPoints: 8.63, hubSecondActiveShift: 5.65, endgameFuel: 2.89, endgameTower: -0.53, hubTransitionFuel: 0.15, foulPoints: -1.17 },
  { team: 7491, totalPoints: 15.94, totalAutoPoints: 2.75, hubSecondActiveShift: 0.43, endgameFuel: 4.73, endgameTower: 0.31, hubTransitionFuel: 1.02, foulPoints: -0.39 },
  { team: 8362, totalPoints: 15.93, totalAutoPoints: 3.45, hubSecondActiveShift: 0.47, endgameFuel: 5.88, endgameTower: -0.09, hubTransitionFuel: 1.25, foulPoints: 6.50 },
  { team: 9237, totalPoints: 15.62, totalAutoPoints: 6.18, hubSecondActiveShift: 5.97, endgameFuel: 8.19, endgameTower: 0.42, hubTransitionFuel: -2.43, foulPoints: 2.37 },
  { team: 11444, totalPoints: 15.13, totalAutoPoints: 0.86, hubSecondActiveShift: 5.54, endgameFuel: 8.12, endgameTower: 0.14, hubTransitionFuel: 0.86, foulPoints: -1.57 },
  { team: 9238, totalPoints: 14.61, totalAutoPoints: 3.24, hubSecondActiveShift: 1.43, endgameFuel: 8.34, endgameTower: 1.07, hubTransitionFuel: 1.64, foulPoints: 0.65 },
  { team: 5225, totalPoints: 14.57, totalAutoPoints: 2.69, hubSecondActiveShift: 7.64, endgameFuel: 5.74, endgameTower: -0.61, hubTransitionFuel: 2.38, foulPoints: -0.63 },
  { team: 5704, totalPoints: 13.77, totalAutoPoints: -1.11, hubSecondActiveShift: 5.30, endgameFuel: 10.42, endgameTower: 0.12, hubTransitionFuel: -0.63, foulPoints: -0.68 },
  { team: 7818, totalPoints: 13.19, totalAutoPoints: 6.82, hubSecondActiveShift: 10.61, endgameFuel: 3.68, endgameTower: -0.52, hubTransitionFuel: -2.46, foulPoints: -0.32 },
  { team: 6591, totalPoints: 11.28, totalAutoPoints: 4.87, hubSecondActiveShift: 7.77, endgameFuel: 0.75, endgameTower: 0.52, hubTransitionFuel: 0.09, foulPoints: 0.46 },
  { team: 9753, totalPoints: 10.99, totalAutoPoints: 3.65, hubSecondActiveShift: 1.13, endgameFuel: 7.56, endgameTower: -0.47, hubTransitionFuel: -0.86, foulPoints: -1.73 },
  { team: 8374, totalPoints: 10.54, totalAutoPoints: 2.85, hubSecondActiveShift: 3.18, endgameFuel: 6.75, endgameTower: -0.37, hubTransitionFuel: 0.94, foulPoints: -0.44 },
  { team: 10629, totalPoints: 8.85, totalAutoPoints: 0.70, hubSecondActiveShift: 3.06, endgameFuel: 6.71, endgameTower: -0.78, hubTransitionFuel: 0.36, foulPoints: -0.35 },
  { team: 9203, totalPoints: -0.60, totalAutoPoints: 3.19, hubSecondActiveShift: 0.66, endgameFuel: -4.71, endgameTower: 0.72, hubTransitionFuel: 0.37, foulPoints: -1.54 },
];

const STAT_KEYS = ['auto', 'steadyScoring', 'clutchFactor', 'driverIQ'];

// Compute derived category values (4 non-overlapping categories)
function computeCategories(d) {
  const clutchBase = d.hubSecondActiveShift + d.endgameFuel;
  return {
    auto: d.totalAutoPoints,
    steadyScoring: d.totalPoints - d.totalAutoPoints - clutchBase,
    clutchFactor: clutchBase + d.endgameTower,
    driverIQ: d.hubTransitionFuel - d.foulPoints,
  };
}

// Assign 0-100 percentages using min-max scaling
function assignPercentiles(teamsWithRaw) {
  const catKeys = STAT_KEYS;
  for (const key of catKeys) {
    const vals = teamsWithRaw.map(t => t.categories[key]);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const range = max - min;
    teamsWithRaw.forEach(t => {
      t.pct[key] = range > 0 ? Math.round(((t.categories[key] - min) / range) * 100) : 50;
    });
  }
}

// Composite score: simple average of 4 percentages
function compositeScore(pct) {
  return STAT_KEYS.reduce((sum, k) => sum + pct[k], 0) / STAT_KEYS.length;
}

// Assign tiers using window-based natural gap detection
// For each tier boundary, search a window around the ideal even-split position
// and pick the position with the largest gap. This balances tier sizes while
// still respecting natural clusters in the data.
const TIER_LABELS = ['S', 'A', 'B', 'C', 'D'];
const MIN_TIER_SIZE = 3;
const WINDOW_SIZE = 3;

function assignTiers(sortedTeams) {
  const n = sortedTeams.length;
  const numTiers = TIER_LABELS.length;
  const idealSize = Math.floor(n / numTiers);

  const gaps = sortedTeams.map((t, i) =>
    i > 0 ? sortedTeams[i - 1].composite - t.composite : 0
  );

  const boundaries = [];
  for (let b = 1; b < numTiers; b++) {
    const idealPos = b * idealSize;
    let bestIdx = idealPos;
    let bestGap = -1;

    const lo = Math.max(MIN_TIER_SIZE, idealPos - WINDOW_SIZE);
    const hi = Math.min(n - MIN_TIER_SIZE, idealPos + WINDOW_SIZE);

    for (let j = lo; j <= hi; j++) {
      const prevBoundary = boundaries.length > 0 ? boundaries[boundaries.length - 1] : 0;
      if (j - prevBoundary < MIN_TIER_SIZE) continue;
      if (gaps[j] > bestGap) {
        bestGap = gaps[j];
        bestIdx = j;
      }
    }
    boundaries.push(bestIdx);
  }

  let tierIdx = 0;
  let nextBoundary = boundaries[0];
  let tierRank = 1;

  sortedTeams.forEach((team, i) => {
    if (tierIdx < boundaries.length && i >= nextBoundary) {
      tierIdx++;
      nextBoundary = boundaries[tierIdx] || n;
      tierRank = 1;
    }
    team.tier = TIER_LABELS[tierIdx] || TIER_LABELS[TIER_LABELS.length - 1];
    team.tierRank = tierRank++;
  });
}

// Build teams array
const teamsWithRaw = RAW_DATA.map((d, i) => ({
  id: i + 1,
  team: d.team,
  categories: computeCategories(d),
  pct: {},
}));

assignPercentiles(teamsWithRaw);

const teams = teamsWithRaw
  .map(t => ({
    id: t.id,
    team: t.team,
    pct: t.pct,
    composite: compositeScore(t.pct),
  }))
  .sort((a, b) => b.composite - a.composite)
  .map((t, i) => ({ ...t, rank: i + 1 }));

assignTiers(teams);

// Top 16 teams for Swiss tournament
export const bracketTeams = teams.slice(0, 16);

export const ROUND_NAMES = {
  1: 'Round 1',
  2: 'Round 2',
  3: 'Round 3',
  4: 'Round 4',
};

export { STAT_KEYS };

export const STAT_LABELS = {
  auto: 'Auto',
  steadyScoring: 'Steady',
  clutchFactor: 'Clutch',
  driverIQ: 'IQ',
};

export const STAT_DESCRIPTIONS = {
  auto: 'Points scored during the autonomous period',
  steadyScoring: 'Consistent teleop scoring outside of late-game surges',
  clutchFactor: 'Late-game scoring and endgame climb performance',
  driverIQ: 'Transition scoring minus foul luck — true driver skill',
};

export const TIER_COLORS = {
  S: '#60a5fa',
  A: '#10b981',
  B: '#f59e0b',
  C: '#f97316',
  D: '#64748b',
};

export { TIER_LABELS };

export default teams;
