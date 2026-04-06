import StatBar from './StatBar';
import { STAT_LABELS, STAT_KEYS, STAT_DESCRIPTIONS, TIER_COLORS } from '../data/teams';

function TierHeader({ tier, count }) {
  return (
    <div className="flex items-center gap-2 mb-2 mt-4 first:mt-0">
      <span
        className="text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0"
        style={{ backgroundColor: TIER_COLORS[tier] + '20', color: TIER_COLORS[tier] }}
      >
        {tier}
      </span>
      <span className="text-xs text-slate-500 uppercase tracking-wide">Tier — {count} teams</span>
    </div>
  );
}

function TeamRow({ team, funny, isQualifier }) {
  return (
    <div className={`bg-surface rounded-lg p-3 border transition-colors ${
      isQualifier ? 'border-accent/40' : 'border-border opacity-60'
    }`}>
      <div className="flex items-center gap-3 mb-2">
        <div className={`text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
          isQualifier ? 'bg-accent/20 text-accent' : 'bg-slate-800 text-slate-500'
        }`}>
          {team.rank}
        </div>
        <span
          className="text-[10px] font-bold w-5 h-5 rounded flex items-center justify-center shrink-0"
          style={{ backgroundColor: TIER_COLORS[team.tier] + '20', color: TIER_COLORS[team.tier] }}
        >
          {team.tier}
        </span>
        <span className="text-lg">{funny.emoji}</span>
        <span className="text-sm font-medium text-slate-300 truncate">{funny.name}</span>
        {isQualifier && (
          <span className="ml-auto text-[10px] font-semibold uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-full shrink-0">
            Swiss
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
        {STAT_KEYS.map(key => (
          <StatBar key={key} label={STAT_LABELS[key]} pct={team.pct[key]} description={STAT_DESCRIPTIONS[key]} />
        ))}
      </div>
    </div>
  );
}

export default function RankingsView({ teams, bracketTeams, funnyNames, onStartBracket }) {
  const qualifierIds = new Set(bracketTeams.map(t => t.id));

  // Group teams by tier
  const tiers = [];
  let currentTier = null;
  for (const team of teams) {
    if (team.tier !== currentTier) {
      tiers.push({ tier: team.tier, teams: [] });
      currentTier = team.tier;
    }
    tiers[tiers.length - 1].teams.push(team);
  }

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="py-3 px-4 border-b border-border sticky top-0 bg-bg z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-50" style={{ fontFamily: 'var(--font-heading)' }}>
            <span className="text-accent">Power</span> Rankings
          </h1>
          <button
            onClick={onStartBracket}
            className="bg-accent hover:bg-accent-hover text-slate-950 font-medium py-1.5 px-4 rounded-lg text-sm transition-colors"
          >
            Start Tournament
          </button>
        </div>
      </header>

      <main className="flex-1 px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-slate-500 text-xs mb-4 text-center">
            40 teams ranked by composite score. Top 16 enter the Swiss tournament.
          </p>
          {tiers.map(({ tier, teams: tierTeams }) => (
            <div key={tier}>
              <TierHeader tier={tier} count={tierTeams.length} />
              <div className="flex flex-col gap-2">
                {tierTeams.map(team => (
                  <TeamRow
                    key={team.id}
                    team={team}
                    funny={funnyNames[team.id]}
                    isQualifier={qualifierIds.has(team.id)}
                  />
                ))}
              </div>
            </div>
          ))}
          <div className="text-center mt-6 mb-8">
            <button
              onClick={onStartBracket}
              className="bg-accent hover:bg-accent-hover text-slate-950 font-medium py-2.5 px-6 rounded-lg text-sm transition-colors"
            >
              Start the Tournament
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
