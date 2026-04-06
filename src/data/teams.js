// 2026 FRC MIMAS Season - 40 teams with blind percentage-based ratings
// Percentages computed from team_stats_2026mimas.csv using min-max scaling

// Raw CSV data embedded as objects
const RAW_DATA = [
  { team: 2137, totalPoints: 216.09, totalAutoPoints: 59.59, shift3: -7.80, shift4: 48.15, endgameFuel: 51.99, minorFoul: 0.37, majorFoul: 0.05, energized: 0.49, supercharged: 0.42, endgameTower: 0.43, totalTower: 0.31 },
  { team: 7166, totalPoints: 192.99, totalAutoPoints: 30.43, shift3: 1.74, shift4: 36.59, endgameFuel: 50.27, minorFoul: 0.11, majorFoul: -0.09, energized: 0.77, supercharged: 0.06, endgameTower: 0.25, totalTower: -0.37 },
  { team: 5712, totalPoints: 188.66, totalAutoPoints: 35.10, shift3: 5.22, shift4: 41.70, endgameFuel: 42.36, minorFoul: 0.05, majorFoul: -0.02, energized: 0.65, supercharged: 0.06, endgameTower: 0.41, totalTower: 1.51 },
  { team: 8608, totalPoints: 148.65, totalAutoPoints: 16.51, shift3: 11.21, shift4: 16.13, endgameFuel: 36.93, minorFoul: 0.44, majorFoul: 0.08, energized: 0.63, supercharged: 0.05, endgameTower: 2.45, totalTower: 3.51 },
  { team: 7056, totalPoints: 113.09, totalAutoPoints: 21.02, shift3: -0.67, shift4: 29.80, endgameFuel: 32.41, minorFoul: 0.18, majorFoul: 0.06, energized: 0.53, supercharged: 0.04, endgameTower: -0.05, totalTower: -0.25 },
  { team: 3707, totalPoints: 92.78, totalAutoPoints: 13.29, shift3: 6.85, shift4: 21.16, endgameFuel: 13.54, minorFoul: 0.30, majorFoul: 0.01, energized: 0.55, supercharged: -0.03, endgameTower: -0.28, totalTower: 0.57 },
  { team: 910, totalPoints: 87.09, totalAutoPoints: 11.15, shift3: 5.21, shift4: 16.52, endgameFuel: 18.57, minorFoul: 0.08, majorFoul: 0.06, energized: 0.41, supercharged: -0.06, endgameTower: -0.04, totalTower: -0.60 },
  { team: 4327, totalPoints: 83.86, totalAutoPoints: 12.05, shift3: 2.04, shift4: 15.24, endgameFuel: 26.02, minorFoul: 0.04, majorFoul: 0.21, energized: 0.66, supercharged: 0.02, endgameTower: -0.06, totalTower: -0.27 },
  { team: 6078, totalPoints: 67.15, totalAutoPoints: 7.50, shift3: 8.08, shift4: 13.80, endgameFuel: 15.92, minorFoul: -0.00, majorFoul: 0.38, energized: 0.12, supercharged: 0.05, endgameTower: -0.22, totalTower: 0.88 },
  { team: 7226, totalPoints: 61.33, totalAutoPoints: 6.38, shift3: 5.42, shift4: 11.37, endgameFuel: 9.36, minorFoul: 0.12, majorFoul: 0.03, energized: 0.38, supercharged: 0.05, endgameTower: -0.57, totalTower: -1.00 },
  { team: 8179, totalPoints: 59.82, totalAutoPoints: 13.92, shift3: 0.08, shift4: 17.27, endgameFuel: 9.49, minorFoul: 0.01, majorFoul: -0.04, energized: 0.17, supercharged: 0.07, endgameTower: 0.27, totalTower: 1.11 },
  { team: 5674, totalPoints: 57.80, totalAutoPoints: 9.75, shift3: 6.88, shift4: 7.30, endgameFuel: 13.39, minorFoul: 0.14, majorFoul: 0.07, energized: 0.37, supercharged: 0.00, endgameTower: 3.90, totalTower: 6.16 },
  { team: 9255, totalPoints: 49.19, totalAutoPoints: 10.07, shift3: 5.48, shift4: 2.55, endgameFuel: 12.19, minorFoul: 0.01, majorFoul: -0.06, energized: 0.32, supercharged: -0.01, endgameTower: 0.83, totalTower: 1.07 },
  { team: 5926, totalPoints: 48.84, totalAutoPoints: 9.66, shift3: 6.82, shift4: 8.91, endgameFuel: 13.97, minorFoul: 0.11, majorFoul: -0.06, energized: 0.28, supercharged: -0.05, endgameTower: 0.21, totalTower: -0.71 },
  { team: 9312, totalPoints: 44.71, totalAutoPoints: 18.02, shift3: 7.38, shift4: 1.28, endgameFuel: 5.57, minorFoul: 0.05, majorFoul: -0.06, energized: 0.45, supercharged: -0.02, endgameTower: 0.25, totalTower: -0.11 },
  { team: 6085, totalPoints: 37.55, totalAutoPoints: 14.27, shift3: 1.84, shift4: 5.16, endgameFuel: 0.82, minorFoul: 0.10, majorFoul: -0.05, energized: 0.20, supercharged: -0.02, endgameTower: 2.72, totalTower: 2.63 },
  { team: 8424, totalPoints: 37.34, totalAutoPoints: 7.20, shift3: -0.19, shift4: 6.50, endgameFuel: 9.01, minorFoul: 0.27, majorFoul: -0.06, energized: 0.25, supercharged: 0.05, endgameTower: 0.44, totalTower: 0.02 },
  { team: 3655, totalPoints: 35.55, totalAutoPoints: 10.87, shift3: 9.22, shift4: -5.61, endgameFuel: 11.60, minorFoul: -0.03, majorFoul: 0.03, energized: 0.32, supercharged: -0.00, endgameTower: -0.60, totalTower: 0.27 },
  { team: 11503, totalPoints: 34.67, totalAutoPoints: 8.01, shift3: 3.35, shift4: 3.38, endgameFuel: 7.69, minorFoul: -0.10, majorFoul: -0.02, energized: 0.18, supercharged: -0.05, endgameTower: -0.15, totalTower: -0.52 },
  { team: 10606, totalPoints: 25.96, totalAutoPoints: 10.21, shift3: 2.55, shift4: -1.29, endgameFuel: 10.82, minorFoul: -0.15, majorFoul: -0.00, energized: 0.02, supercharged: 0.00, endgameTower: -0.46, totalTower: 4.17 },
  { team: 1940, totalPoints: 23.69, totalAutoPoints: 1.38, shift3: 8.43, shift4: 3.19, endgameFuel: 3.56, minorFoul: -0.04, majorFoul: 0.03, energized: 0.09, supercharged: -0.01, endgameTower: -0.30, totalTower: -1.27 },
  { team: 4776, totalPoints: 23.02, totalAutoPoints: 5.70, shift3: 2.93, shift4: -2.15, endgameFuel: 10.34, minorFoul: -0.08, majorFoul: -0.04, energized: 0.13, supercharged: 0.03, endgameTower: 0.79, totalTower: 0.72 },
  { team: 7289, totalPoints: 21.01, totalAutoPoints: 11.04, shift3: 4.44, shift4: -4.53, endgameFuel: 12.07, minorFoul: -0.11, majorFoul: -0.06, energized: 0.09, supercharged: -0.03, endgameTower: -0.58, totalTower: -1.09 },
  { team: 10577, totalPoints: 20.17, totalAutoPoints: 8.66, shift3: 0.66, shift4: 4.53, endgameFuel: 3.61, minorFoul: 0.06, majorFoul: -0.07, energized: -0.03, supercharged: -0.01, endgameTower: -0.79, totalTower: -0.43 },
  { team: 9251, totalPoints: 18.97, totalAutoPoints: 5.14, shift3: -0.62, shift4: 1.28, endgameFuel: 3.64, minorFoul: 0.19, majorFoul: -0.06, energized: 0.12, supercharged: -0.05, endgameTower: -0.07, totalTower: 1.10 },
  { team: 1504, totalPoints: 18.46, totalAutoPoints: 11.98, shift3: 4.87, shift4: 0.50, endgameFuel: -1.10, minorFoul: 0.02, majorFoul: -0.12, energized: 0.02, supercharged: -0.00, endgameTower: 0.44, totalTower: -0.39 },
  { team: 11490, totalPoints: 17.06, totalAutoPoints: 8.63, shift3: -5.02, shift4: 10.67, endgameFuel: 2.89, minorFoul: -0.06, majorFoul: -0.06, energized: 0.07, supercharged: -0.04, endgameTower: -0.53, totalTower: 0.35 },
  { team: 7491, totalPoints: 15.94, totalAutoPoints: 2.75, shift3: 5.87, shift4: -5.44, endgameFuel: 4.73, minorFoul: -0.13, majorFoul: 0.03, energized: 0.19, supercharged: -0.04, endgameTower: 0.31, totalTower: -0.08 },
  { team: 8362, totalPoints: 15.93, totalAutoPoints: 3.45, shift3: -1.40, shift4: 1.87, endgameFuel: 5.88, minorFoul: 0.06, majorFoul: -0.02, energized: 0.01, supercharged: -0.01, endgameTower: -0.09, totalTower: -0.65 },
  { team: 9237, totalPoints: 15.62, totalAutoPoints: 6.18, shift3: 13.97, shift4: -8.00, endgameFuel: 8.19, minorFoul: 0.15, majorFoul: 0.00, energized: -0.05, supercharged: -0.00, endgameTower: 0.42, totalTower: -0.01 },
  { team: 11444, totalPoints: 15.13, totalAutoPoints: 0.86, shift3: 1.47, shift4: 4.08, endgameFuel: 8.12, minorFoul: -0.00, majorFoul: 0.01, energized: -0.05, supercharged: -0.04, endgameTower: 0.14, totalTower: -0.77 },
  { team: 9238, totalPoints: 14.61, totalAutoPoints: 3.24, shift3: -1.71, shift4: 3.13, endgameFuel: 8.34, minorFoul: -0.12, majorFoul: 0.39, energized: -0.07, supercharged: -0.01, endgameTower: 1.07, totalTower: 1.85 },
  { team: 5225, totalPoints: 14.57, totalAutoPoints: 2.69, shift3: 7.88, shift4: -0.24, endgameFuel: 5.74, minorFoul: -0.18, majorFoul: 0.03, energized: -0.10, supercharged: 0.05, endgameTower: -0.61, totalTower: -0.61 },
  { team: 5704, totalPoints: 13.77, totalAutoPoints: -1.11, shift3: 11.94, shift4: -6.64, endgameFuel: 10.42, minorFoul: -0.12, majorFoul: 0.06, energized: 0.03, supercharged: 0.01, endgameTower: 0.12, totalTower: -0.28 },
  { team: 7818, totalPoints: 13.19, totalAutoPoints: 6.82, shift3: 11.35, shift4: -0.73, endgameFuel: 3.68, minorFoul: 0.06, majorFoul: -0.10, energized: 0.05, supercharged: 0.01, endgameTower: -0.52, totalTower: 0.04 },
  { team: 6591, totalPoints: 11.28, totalAutoPoints: 4.87, shift3: 2.95, shift4: 4.82, endgameFuel: 0.75, minorFoul: 0.11, majorFoul: -0.00, energized: 0.02, supercharged: 0.00, endgameTower: 0.52, totalTower: -0.12 },
  { team: 9753, totalPoints: 10.99, totalAutoPoints: 3.65, shift3: 4.23, shift4: -3.09, endgameFuel: 7.56, minorFoul: -0.04, majorFoul: 0.02, energized: 0.03, supercharged: -0.00, endgameTower: -0.47, totalTower: -0.55 },
  { team: 8374, totalPoints: 10.54, totalAutoPoints: 2.85, shift3: 3.82, shift4: -0.64, endgameFuel: 6.75, minorFoul: 0.27, majorFoul: 0.38, energized: -0.13, supercharged: -0.03, endgameTower: -0.37, totalTower: -0.41 },
  { team: 10629, totalPoints: 8.85, totalAutoPoints: 0.70, shift3: 4.98, shift4: -1.91, endgameFuel: 6.71, minorFoul: -0.02, majorFoul: 0.01, energized: -0.14, supercharged: -0.02, endgameTower: -0.78, totalTower: -0.70 },
  { team: 9203, totalPoints: -0.60, totalAutoPoints: 3.19, shift3: 5.75, shift4: -5.10, endgameFuel: -4.71, minorFoul: 0.04, majorFoul: -0.05, energized: -0.06, supercharged: 0.01, endgameTower: 0.72, totalTower: 1.58 },
];

const STAT_KEYS = ['auto', 'steadyScoring', 'clutchFactor', 'climb'];

// Compute derived category values (4 non-overlapping categories)
function computeCategories(d) {
  const clutch = d.shift3 + d.shift4 + d.endgameFuel;
  return {
    auto: d.totalAutoPoints,
    steadyScoring: d.totalPoints - d.totalAutoPoints - clutch,
    clutchFactor: clutch,
    climb: d.endgameTower + d.totalTower,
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

// Top 32 teams for bracket
export const bracketTeams = teams.slice(0, 32);

// Seeded first-round matchups (standard bracket):
// 1v32, 16v17, 8v25, 9v24, 4v29, 13v20, 5v28, 12v21,
// 2v31, 15v18, 7v26, 10v23, 3v30, 14v19, 6v27, 11v22
export function getFirstRoundMatchups() {
  const bt = bracketTeams;
  const pairings = [
    [0, 31], [15, 16], [7, 24], [8, 23],
    [3, 28], [12, 19], [4, 27], [11, 20],
    [1, 30], [14, 17], [6, 25], [9, 22],
    [2, 29], [13, 18], [5, 26], [10, 21],
  ];
  return pairings.map(([a, b]) => {
    const swap = Math.random() < 0.5;
    return {
      teamA: swap ? bt[b] : bt[a],
      teamB: swap ? bt[a] : bt[b],
    };
  });
}

export const ROUND_NAMES = {
  32: 'Round of 32',
  16: 'Round of 16',
  8: 'Quarterfinals',
  4: 'Semifinals',
  2: 'Championship',
};

export { STAT_KEYS };

export const STAT_LABELS = {
  auto: 'Auto',
  steadyScoring: 'Steady',
  clutchFactor: 'Clutch',
  climb: 'Climb',
};

export const STAT_DESCRIPTIONS = {
  auto: 'Points scored during the autonomous period',
  steadyScoring: 'Consistent teleop scoring outside of late-game surges',
  clutchFactor: 'Late-game scoring ability when it matters most',
  climb: 'Endgame tower climbing and positioning performance',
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
