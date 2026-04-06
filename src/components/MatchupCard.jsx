import StatBar from './StatBar';
import { STAT_LABELS, STAT_KEYS, STAT_DESCRIPTIONS } from '../data/teams';

function TeamCard({ funny, team, record, onPick }) {
  const avg = Math.round(STAT_KEYS.reduce((sum, key) => sum + team.pct[key], 0) / STAT_KEYS.length);

  return (
    <button
      onClick={onPick}
      className="flex-1 flex flex-col min-h-0 bg-surface rounded-xl p-3 md:p-5 border border-border
        hover:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg
        focus:outline-none transition-colors cursor-pointer"
    >
      <div className="shrink-0 text-xl md:text-4xl mb-1 text-center">{funny.emoji}</div>
      <h3 className="shrink-0 text-xs md:text-sm font-medium text-slate-400 mb-1 text-center truncate">{funny.name}</h3>
      {record && (record.wins > 0 || record.losses > 0) && (
        <p className="shrink-0 text-[10px] text-slate-500 text-center mb-1">{record.wins}-{record.losses}</p>
      )}
      <div className="flex-1 flex flex-col justify-evenly min-h-0 gap-1">
        {STAT_KEYS.map((key) => (
          <StatBar key={key} label={STAT_LABELS[key]} pct={team.pct[key]} description={STAT_DESCRIPTIONS[key]} />
        ))}
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-border mt-1">
          <span className="text-[10px] md:text-xs font-medium text-slate-300 uppercase tracking-wide">Score</span>
          <span className="text-xs md:text-sm font-semibold text-slate-50">
            {avg}
          </span>
        </div>
      </div>
      <div className="shrink-0 mt-2 border border-accent text-accent hover:bg-accent hover:text-slate-950 font-medium py-1 md:py-2 px-3 md:px-4 rounded-lg transition-colors text-xs md:text-sm">
        Pick This Bot
      </div>
    </button>
  );
}

export default function MatchupCard({ teamA, teamB, funnyNames, records, currentRound, onPick }) {
  return (
    <div className="animate-in h-full">
      <div className="flex flex-col sm:flex-row gap-2 md:gap-6 items-stretch h-full max-w-3xl mx-auto">
        <TeamCard funny={funnyNames[teamA.id]} team={teamA} record={currentRound > 1 ? records?.[teamA.id] : null} onPick={() => onPick(teamA)} />

        <div className="flex items-center justify-center shrink-0">
          <span className="text-slate-500 text-xs font-medium tracking-widest uppercase">vs</span>
        </div>

        <TeamCard funny={funnyNames[teamB.id]} team={teamB} record={currentRound > 1 ? records?.[teamB.id] : null} onPick={() => onPick(teamB)} />
      </div>
    </div>
  );
}
