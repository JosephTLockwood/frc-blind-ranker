// 2026 FRC Michigan CMP Division 3 - 41 teams with blind percentage-based ratings
// Percentages computed from team_stats_2026micmp3.csv using min-max scaling

// Raw CSV data embedded as objects
const RAW_DATA = [
  { team: 5086, totalPoints: 222.60, totalAutoPoints: 33.47, hubSecondActiveShift: 62.40, endgameFuel: 62.04, endgameTower: -1.05, hubTransitionFuel: 7.51, foulPoints: 0.88 },
  { team: 2137, totalPoints: 222.69, totalAutoPoints: 43.56, hubSecondActiveShift: 51.13, endgameFuel: 52.51, endgameTower: -1.30, hubTransitionFuel: 0.48, foulPoints: -0.79 },
  { team: 8373, totalPoints: 183.45, totalAutoPoints: 8.04, hubSecondActiveShift: 60.89, endgameFuel: 62.94, endgameTower: 0.79, hubTransitionFuel: 8.86, foulPoints: 2.67 },
  { team: 7166, totalPoints: 180.94, totalAutoPoints: 51.62, hubSecondActiveShift: 30.87, endgameFuel: 50.12, endgameTower: -2.00, hubTransitionFuel: 16.50, foulPoints: 2.19 },
  { team: 4391, totalPoints: 171.58, totalAutoPoints: 38.60, hubSecondActiveShift: 33.09, endgameFuel: 53.48, endgameTower: -1.04, hubTransitionFuel: 14.26, foulPoints: 0.06 },
  { team: 33, totalPoints: 169.30, totalAutoPoints: 22.63, hubSecondActiveShift: 47.22, endgameFuel: 54.91, endgameTower: 1.33, hubTransitionFuel: -0.43, foulPoints: 2.59 },
  { team: 70, totalPoints: 168.24, totalAutoPoints: 25.78, hubSecondActiveShift: 37.21, endgameFuel: 45.62, endgameTower: 0.79, hubTransitionFuel: 8.11, foulPoints: -0.53 },
  { team: 2851, totalPoints: 164.01, totalAutoPoints: 17.62, hubSecondActiveShift: 43.12, endgameFuel: 31.22, endgameTower: 2.10, hubTransitionFuel: 12.45, foulPoints: 2.91 },
  { team: 5066, totalPoints: 159.21, totalAutoPoints: 25.74, hubSecondActiveShift: 39.07, endgameFuel: 38.22, endgameTower: -1.04, hubTransitionFuel: 10.85, foulPoints: 0.55 },
  { team: 2337, totalPoints: 157.44, totalAutoPoints: 32.77, hubSecondActiveShift: 40.97, endgameFuel: 40.74, endgameTower: -2.55, hubTransitionFuel: 13.60, foulPoints: 0.10 },
  { team: 548, totalPoints: 155.98, totalAutoPoints: 21.00, hubSecondActiveShift: 36.95, endgameFuel: 53.73, endgameTower: -0.66, hubTransitionFuel: -0.90, foulPoints: -1.75 },
  { team: 5712, totalPoints: 149.90, totalAutoPoints: 19.00, hubSecondActiveShift: 21.66, endgameFuel: 48.45, endgameTower: 0.22, hubTransitionFuel: 3.95, foulPoints: 1.58 },
  { team: 2960, totalPoints: 148.89, totalAutoPoints: 31.17, hubSecondActiveShift: 15.45, endgameFuel: 35.32, endgameTower: 0.86, hubTransitionFuel: 14.61, foulPoints: 5.54 },
  { team: 68, totalPoints: 148.18, totalAutoPoints: 34.10, hubSecondActiveShift: 32.35, endgameFuel: 34.46, endgameTower: 0.11, hubTransitionFuel: 14.77, foulPoints: 1.30 },
  { team: 6152, totalPoints: 142.93, totalAutoPoints: 22.10, hubSecondActiveShift: 28.21, endgameFuel: 31.56, endgameTower: 2.36, hubTransitionFuel: 11.42, foulPoints: 0.44 },
  { team: 8612, totalPoints: 134.72, totalAutoPoints: 37.32, hubSecondActiveShift: 32.62, endgameFuel: 17.70, endgameTower: 0.14, hubTransitionFuel: 12.28, foulPoints: -2.02 },
  { team: 1481, totalPoints: 131.66, totalAutoPoints: 6.10, hubSecondActiveShift: 38.51, endgameFuel: 32.97, endgameTower: -0.23, hubTransitionFuel: 11.42, foulPoints: -0.64 },
  { team: 4779, totalPoints: 126.07, totalAutoPoints: 22.56, hubSecondActiveShift: 41.52, endgameFuel: 34.39, endgameTower: -0.78, hubTransitionFuel: -3.07, foulPoints: 2.79 },
  { team: 8280, totalPoints: 110.78, totalAutoPoints: 22.78, hubSecondActiveShift: 28.12, endgameFuel: 14.00, endgameTower: 2.14, hubTransitionFuel: 3.62, foulPoints: 5.29 },
  { team: 3322, totalPoints: 119.33, totalAutoPoints: 14.81, hubSecondActiveShift: 34.52, endgameFuel: 33.76, endgameTower: 1.75, hubTransitionFuel: -0.46, foulPoints: 1.29 },
  { team: 4392, totalPoints: 118.05, totalAutoPoints: 18.44, hubSecondActiveShift: 32.31, endgameFuel: 41.47, endgameTower: -0.72, hubTransitionFuel: -1.57, foulPoints: 4.44 },
  { team: 5675, totalPoints: 115.45, totalAutoPoints: 18.39, hubSecondActiveShift: 19.90, endgameFuel: 34.12, endgameTower: 1.97, hubTransitionFuel: 11.37, foulPoints: -1.17 },
  { team: 7056, totalPoints: 108.11, totalAutoPoints: 13.45, hubSecondActiveShift: 27.43, endgameFuel: 33.63, endgameTower: -0.56, hubTransitionFuel: 2.70, foulPoints: -1.36 },
  { team: 5843, totalPoints: 100.92, totalAutoPoints: 31.47, hubSecondActiveShift: 15.95, endgameFuel: 15.62, endgameTower: -0.49, hubTransitionFuel: 5.40, foulPoints: 1.41 },
  { team: 123, totalPoints: 91.11, totalAutoPoints: 29.39, hubSecondActiveShift: 22.51, endgameFuel: 19.97, endgameTower: 6.04, hubTransitionFuel: -0.38, foulPoints: -0.28 },
  { team: 4967, totalPoints: 102.03, totalAutoPoints: 23.68, hubSecondActiveShift: 30.99, endgameFuel: 19.30, endgameTower: 0.25, hubTransitionFuel: 4.56, foulPoints: -0.20 },
  { team: 8397, totalPoints: 97.71, totalAutoPoints: 18.66, hubSecondActiveShift: 22.87, endgameFuel: 32.15, endgameTower: 0.07, hubTransitionFuel: 4.94, foulPoints: 9.03 },
  { team: 5229, totalPoints: 99.79, totalAutoPoints: 15.22, hubSecondActiveShift: 35.11, endgameFuel: 28.40, endgameTower: 1.02, hubTransitionFuel: 2.00, foulPoints: -1.78 },
  { team: 818, totalPoints: 88.95, totalAutoPoints: 31.03, hubSecondActiveShift: 11.90, endgameFuel: 2.05, endgameTower: 9.64, hubTransitionFuel: 5.19, foulPoints: 1.44 },
  { team: 7054, totalPoints: 89.50, totalAutoPoints: 7.35, hubSecondActiveShift: 22.13, endgameFuel: 28.72, endgameTower: 1.20, hubTransitionFuel: 6.47, foulPoints: -1.68 },
  { team: 4810, totalPoints: 81.83, totalAutoPoints: 15.43, hubSecondActiveShift: 10.93, endgameFuel: 16.45, endgameTower: 3.46, hubTransitionFuel: 6.34, foulPoints: 1.39 },
  { team: 910, totalPoints: 79.92, totalAutoPoints: 19.41, hubSecondActiveShift: 22.53, endgameFuel: 23.29, endgameTower: -0.91, hubTransitionFuel: 3.07, foulPoints: -0.46 },
  { team: 288, totalPoints: 78.16, totalAutoPoints: 20.08, hubSecondActiveShift: 20.90, endgameFuel: 29.98, endgameTower: 0.23, hubTransitionFuel: -3.67, foulPoints: 2.45 },
  { team: 3452, totalPoints: 75.43, totalAutoPoints: 22.10, hubSecondActiveShift: 7.77, endgameFuel: 25.48, endgameTower: 0.81, hubTransitionFuel: 4.06, foulPoints: 3.24 },
  { team: 894, totalPoints: 71.99, totalAutoPoints: 8.54, hubSecondActiveShift: 20.18, endgameFuel: 30.07, endgameTower: -0.84, hubTransitionFuel: -4.52, foulPoints: 0.89 },
  { team: 6637, totalPoints: 57.56, totalAutoPoints: 8.61, hubSecondActiveShift: 0.34, endgameFuel: -1.73, endgameTower: -0.18, hubTransitionFuel: 14.27, foulPoints: 7.25 },
  { team: 7188, totalPoints: 60.85, totalAutoPoints: 4.84, hubSecondActiveShift: 38.58, endgameFuel: -0.08, endgameTower: -0.10, hubTransitionFuel: 0.48, foulPoints: -1.20 },
  { team: 3618, totalPoints: 48.46, totalAutoPoints: 8.57, hubSecondActiveShift: 16.03, endgameFuel: 8.84, endgameTower: 1.24, hubTransitionFuel: -4.97, foulPoints: 1.29 },
  { team: 1718, totalPoints: 22.79, totalAutoPoints: 5.48, hubSecondActiveShift: 9.31, endgameFuel: -11.31, endgameTower: -1.76, hubTransitionFuel: 9.55, foulPoints: -2.24 },
  { team: 4956, totalPoints: 6.04, totalAutoPoints: 7.67, hubSecondActiveShift: -1.60, endgameFuel: -5.14, endgameTower: -0.70, hubTransitionFuel: -0.46, foulPoints: -2.23 },
  { team: 1711, totalPoints: 4.77, totalAutoPoints: -1.92, hubSecondActiveShift: 5.60, endgameFuel: 4.91, endgameTower: -0.47, hubTransitionFuel: 1.60, foulPoints: 0.38 },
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
