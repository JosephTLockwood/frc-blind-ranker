// Swiss tournament pairing logic

export function initRecords(swissTeams) {
  const records = {};
  for (const t of swissTeams) {
    records[t.id] = { wins: 0, losses: 0, opponents: new Set() };
  }
  return records;
}

export function updateRecords(records, results) {
  const next = { ...records };
  for (const { winner, loser } of results) {
    next[winner.id] = {
      wins: records[winner.id].wins + 1,
      losses: records[winner.id].losses,
      opponents: new Set([...records[winner.id].opponents, loser.id]),
    };
    next[loser.id] = {
      wins: records[loser.id].wins,
      losses: records[loser.id].losses + 1,
      opponents: new Set([...records[loser.id].opponents, winner.id]),
    };
  }
  return next;
}

// Round 1: seed-based pairs (1v9, 2v10, ..., 8v16)
export function getSwissRound1Matchups(swissTeams) {
  const half = swissTeams.length / 2;
  const matchups = [];
  for (let i = 0; i < half; i++) {
    const swap = Math.random() < 0.5;
    matchups.push({
      teamA: swap ? swissTeams[i + half] : swissTeams[i],
      teamB: swap ? swissTeams[i] : swissTeams[i + half],
    });
  }
  return matchups;
}

// Rounds 2-4: pair by W-L differential, avoid rematches
export function buildSwissRoundMatchups(swissTeams, records) {
  // Sort teams by score diff (desc), then composite rank (asc) as tiebreaker
  const ordered = [...swissTeams].sort((a, b) => {
    const diffA = records[a.id].wins - records[a.id].losses;
    const diffB = records[b.id].wins - records[b.id].losses;
    if (diffB !== diffA) return diffB - diffA;
    return a.rank - b.rank;
  });

  const matchups = [];
  const paired = new Set();

  for (let i = 0; i < ordered.length; i++) {
    if (paired.has(ordered[i].id)) continue;
    const teamA = ordered[i];

    // Try to find opponent not yet played
    let found = false;
    for (let j = i + 1; j < ordered.length; j++) {
      if (paired.has(ordered[j].id)) continue;
      if (records[teamA.id].opponents.has(ordered[j].id)) continue;
      const teamB = ordered[j];
      paired.add(teamA.id);
      paired.add(teamB.id);
      const swap = Math.random() < 0.5;
      matchups.push({
        teamA: swap ? teamB : teamA,
        teamB: swap ? teamA : teamB,
      });
      found = true;
      break;
    }

    // Fallback: allow rematch
    if (!found) {
      for (let j = i + 1; j < ordered.length; j++) {
        if (paired.has(ordered[j].id)) continue;
        const teamB = ordered[j];
        paired.add(teamA.id);
        paired.add(teamB.id);
        const swap = Math.random() < 0.5;
        matchups.push({
          teamA: swap ? teamB : teamA,
          teamB: swap ? teamA : teamB,
        });
        break;
      }
    }
  }

  return matchups;
}
