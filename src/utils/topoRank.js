import { STAT_KEYS } from '../data/teams';

function weightedComposite(team, weights) {
  return STAT_KEYS.reduce((sum, k) => sum + weights[k] * team.pct[k], 0);
}

// Tarjan's SCC algorithm
function tarjanSCC(adj, nodeIds) {
  let index = 0;
  const stack = [];
  const onStack = new Set();
  const indices = {};
  const lowlinks = {};
  const components = [];

  function strongConnect(v) {
    indices[v] = index;
    lowlinks[v] = index;
    index++;
    stack.push(v);
    onStack.add(v);

    for (const w of (adj[v] || [])) {
      if (!(w in indices)) {
        strongConnect(w);
        lowlinks[v] = Math.min(lowlinks[v], lowlinks[w]);
      } else if (onStack.has(w)) {
        lowlinks[v] = Math.min(lowlinks[v], indices[w]);
      }
    }

    if (lowlinks[v] === indices[v]) {
      const component = [];
      let w;
      do {
        w = stack.pop();
        onStack.delete(w);
        component.push(w);
      } while (w !== v);
      components.push(component);
    }
  }

  for (const v of nodeIds) {
    if (!(v in indices)) {
      strongConnect(v);
    }
  }

  return components;
}

// Topological sort of SCC DAG using Kahn's algorithm
// When multiple SCCs have in-degree 0, sort by best weighted composite
function topoSortSCCs(components, sccEdges, teamMap, weights) {
  const n = components.length;
  const inDegree = new Array(n).fill(0);

  for (const [, dests] of sccEdges) {
    for (const d of dests) {
      inDegree[d]++;
    }
  }

  // Best weighted composite in each SCC (for tiebreaking)
  const sccBest = components.map(comp => {
    return Math.max(...comp.map(id => weightedComposite(teamMap[id], weights)));
  });

  const queue = [];
  for (let i = 0; i < n; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const sorted = [];
  while (queue.length > 0) {
    // Sort queue by best composite (descending) for deterministic ordering
    queue.sort((a, b) => sccBest[b] - sccBest[a]);
    const node = queue.shift();
    sorted.push(node);
    for (const neighbor of (sccEdges.get(node) || [])) {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) queue.push(neighbor);
    }
  }

  return sorted;
}

export function computeTopoRanking(picks, swissTeams, weights) {
  // Build adjacency list: winner -> [losers]
  const adj = {};
  const teamMap = {};
  const nodeIds = [];

  for (const t of swissTeams) {
    adj[t.id] = [];
    teamMap[t.id] = t;
    nodeIds.push(t.id);
  }

  for (const { chosen, rejected } of picks) {
    if (adj[chosen.id]) {
      adj[chosen.id].push(rejected.id);
    }
  }

  // Find SCCs
  const components = tarjanSCC(adj, nodeIds);

  // Map each team to its SCC index
  const teamToSCC = {};
  for (let i = 0; i < components.length; i++) {
    for (const id of components[i]) {
      teamToSCC[id] = i;
    }
  }

  // Build DAG of SCCs
  const sccEdges = new Map();
  for (let i = 0; i < components.length; i++) {
    sccEdges.set(i, new Set());
  }
  for (const { chosen, rejected } of picks) {
    const sccA = teamToSCC[chosen.id];
    const sccB = teamToSCC[rejected.id];
    if (sccA !== undefined && sccB !== undefined && sccA !== sccB) {
      sccEdges.get(sccA).add(sccB);
    }
  }

  // Topological sort
  const sccOrder = topoSortSCCs(components, sccEdges, teamMap, weights);

  // Flatten: within each SCC, sort by weighted composite
  const finalRanking = [];
  for (const sccIdx of sccOrder) {
    const teamsInSCC = components[sccIdx]
      .map(id => teamMap[id])
      .filter(Boolean)
      .sort((a, b) => weightedComposite(b, weights) - weightedComposite(a, weights));
    finalRanking.push(...teamsInSCC);
  }

  return finalRanking.map((t, i) => ({ ...t, topoRank: i + 1 }));
}
