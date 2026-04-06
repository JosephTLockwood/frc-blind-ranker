import { ROUND_NAMES } from '../data/teams';

function MatchupCell({ result }) {
  const { winner, loser } = result;
  const topIsHigherRank = winner.rank < loser.rank;
  const top = topIsHigherRank ? winner : loser;
  const bottom = topIsHigherRank ? loser : winner;
  const topWon = top.id === winner.id;
  const bottomWon = bottom.id === winner.id;

  return (
    <div className="bg-surface rounded border border-border text-xs">
      <div className={`flex items-center gap-1 px-1.5 py-[3px] border-b border-border ${topWon ? '' : 'opacity-50'}`}>
        <span className="w-5 text-right shrink-0 text-slate-500">#{top.rank}</span>
        <span className={`truncate ${topWon ? 'font-medium text-accent' : 'text-slate-600'}`}>Team {top.team}</span>
      </div>
      <div className={`flex items-center gap-1 px-1.5 py-[3px] ${bottomWon ? '' : 'opacity-50'}`}>
        <span className="w-5 text-right shrink-0 text-slate-500">#{bottom.rank}</span>
        <span className={`truncate ${bottomWon ? 'font-medium text-accent' : 'text-slate-600'}`}>Team {bottom.team}</span>
      </div>
    </div>
  );
}

function StandingsTable({ records, swissTeams }) {
  const standings = [...swissTeams]
    .map(t => ({
      ...t,
      wins: records[t.id]?.wins || 0,
      losses: records[t.id]?.losses || 0,
    }))
    .sort((a, b) => {
      const diffA = a.wins - a.losses;
      const diffB = b.wins - b.losses;
      if (diffB !== diffA) return diffB - diffA;
      return a.rank - b.rank;
    });

  return (
    <div className="mt-4">
      <h4 className="text-[10px] text-slate-500 uppercase tracking-wide mb-2 text-center">Final Standings</h4>
      <div className="bg-surface rounded-lg border border-border overflow-hidden">
        <div className="grid grid-cols-[2rem_1fr_3rem] gap-1 px-2 py-1 border-b border-border text-[10px] text-slate-500 uppercase tracking-wide">
          <span className="text-right">#</span>
          <span>Team</span>
          <span className="text-center">W-L</span>
        </div>
        {standings.map((t, i) => (
          <div key={t.id} className={`grid grid-cols-[2rem_1fr_3rem] gap-1 px-2 py-1 text-xs ${i < standings.length - 1 ? 'border-b border-border/50' : ''}`}>
            <span className="text-right text-slate-500">{i + 1}</span>
            <span className="text-slate-300 truncate">Team {t.team}</span>
            <span className="text-center text-slate-400">{t.wins}-{t.losses}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SwissResultsDisplay({ swissResults, swissTeams }) {
  const { roundResults, records } = swissResults;
  const rounds = [1, 2, 3, 4].filter(r => roundResults[r]?.length > 0);

  return (
    <div>
      <div className="space-y-3">
        {rounds.map(round => (
          <div key={round}>
            <h4 className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">{ROUND_NAMES[round]}</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5">
              {roundResults[round].map((result, i) => (
                <MatchupCell key={i} result={result} />
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* Standings table removed — topo ranking is the authoritative ranking */}
    </div>
  );
}
