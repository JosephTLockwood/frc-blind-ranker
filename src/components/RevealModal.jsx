import { useState, useEffect, useMemo } from 'react';
import { Trophy } from 'lucide-react';
import BracketDisplay from './BracketDisplay';
import { STAT_KEYS, STAT_LABELS, STAT_DESCRIPTIONS, TIER_COLORS } from '../data/teams';
import StatBar from './StatBar';
import { inferWeights, personalizedRanking, getScoutProfile } from '../utils/preferences';

export default function RevealModal({ bracketResults, funnyNames, allTeams, picks, onClose }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const champion = bracketResults[2]?.[0];

  const { weights, profile, rankedTeams } = useMemo(() => {
    const w = inferWeights(picks || []);
    const p = getScoutProfile(w);
    const r = personalizedRanking(allTeams, w);
    return { weights: w, profile: p, rankedTeams: r };
  }, [picks, allTeams]);

  return (
    <div className="fixed inset-0 bg-bg/95 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen py-4 px-3 md:py-8 md:px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-4 md:mb-8 animate-in">
            <h2 className="text-xl md:text-3xl font-bold text-slate-50 mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
              Bracket Reveal
            </h2>
            <p className="text-slate-400 text-sm">Let's see which bots you actually picked</p>
          </div>

          {champion && revealed && (
            <div className="text-center mb-4 md:mb-10 animate-in">
              <div className="bg-surface border border-accent rounded-xl p-3 md:p-6 inline-block">
                <div className="text-2xl md:text-4xl mb-1 md:mb-2">{funnyNames[champion.id]?.emoji}</div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-accent" />
                  <p className="text-accent text-xs font-medium uppercase tracking-wider">Your Champion</p>
                </div>
                <p className="text-slate-500 text-sm mb-1">{funnyNames[champion.id]?.name}</p>
                <p className="text-xl md:text-2xl font-bold text-slate-50">
                  #{champion.rank} — Team {champion.team}
                </p>
                <span
                  className="inline-block mt-2 text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: TIER_COLORS[champion.tier] + '20', color: TIER_COLORS[champion.tier] }}
                >
                  {champion.tier}-Tier
                </span>
              </div>
            </div>
          )}

          {revealed && (
            <div className="animate-in">
              <BracketDisplay bracketResults={bracketResults} />
            </div>
          )}

          {revealed && (
            <div className="mt-4 md:mt-8 animate-in">
              <SummaryStats bracketResults={bracketResults} />

              <ScoutingProfile profile={profile} weights={weights} />

              <div className="mt-6">
                <h3 className="text-sm font-bold text-slate-50 mb-3 text-center uppercase tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
                  Your Personalized Rankings
                </h3>
                <p className="text-slate-500 text-xs mb-3 text-center">
                  All 40 teams re-ranked based on what you prioritize
                </p>
                <div className="flex flex-col gap-1.5">
                  {rankedTeams.map(team => (
                    <div key={team.id} className={`bg-surface rounded-lg border px-3 py-2 ${team.personalRank <= 32 ? 'border-accent/40' : 'border-border opacity-60'}`}>
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className={`text-xs font-bold w-6 text-right shrink-0 ${team.personalRank <= 32 ? 'text-accent' : 'text-slate-500'}`}>
                          #{team.personalRank}
                        </span>
                        <span
                          className="text-[10px] font-bold w-5 h-5 rounded flex items-center justify-center shrink-0"
                          style={{ backgroundColor: TIER_COLORS[team.tier] + '20', color: TIER_COLORS[team.tier] }}
                        >
                          {team.tier}
                        </span>
                        <span className="text-sm font-medium text-slate-200 shrink-0">
                          Team {team.team}
                        </span>
                        <span className="text-xs text-slate-500 truncate min-w-0">
                          {funnyNames[team.id]?.emoji} {funnyNames[team.id]?.name}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                        {STAT_KEYS.map(key => (
                          <StatBar key={key} label={STAT_LABELS[key]} pct={team.pct[key]} description={STAT_DESCRIPTIONS[key]} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center mt-6 mb-4">
                <button
                  onClick={onClose}
                  className="bg-accent hover:bg-accent-hover text-slate-950 font-medium py-2.5 px-6 rounded-lg text-sm transition-colors"
                >
                  Pick Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ScoutingProfile({ profile, weights }) {
  return (
    <div className="bg-surface rounded-xl p-4 md:p-6 border border-border mt-4">
      <h3 className="text-xs md:text-sm font-medium text-slate-50 mb-1 text-center uppercase tracking-wide">Your Scouting Profile</h3>
      <p className="text-lg md:text-xl font-bold text-accent text-center mb-1">{profile.label}</p>
      <p className="text-xs text-slate-400 text-center mb-4">{profile.description}</p>
      <div className="max-w-sm mx-auto space-y-2">
        {profile.weights.map(({ key, weight }) => (
          <div key={key} className="flex items-center gap-2">
            <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-wide w-24 shrink-0">{STAT_LABELS[key]}</span>
            <div className="flex-1 h-2 rounded-full bg-surface-elevated overflow-hidden">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${Math.round(weight * 100)}%` }}
              />
            </div>
            <span className="text-xs text-slate-300 font-medium w-8 text-right">{Math.round(weight * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SummaryStats({ bracketResults }) {
  let upsets = 0;
  let chalk = 0;
  let total = 0;

  for (const round of [32, 16, 8, 4, 2]) {
    const winners = bracketResults[round] || [];
    const losers = bracketResults[`${round}_losers`] || [];
    for (let i = 0; i < winners.length; i++) {
      total++;
      if (losers[i] && winners[i].rank > losers[i].rank) {
        upsets++;
      } else {
        chalk++;
      }
    }
  }

  const madnessScore = total > 0 ? Math.round((upsets / total) * 100) : 0;

  return (
    <div className="bg-surface rounded-xl p-4 md:p-6 border border-border">
      <h3 className="text-xs md:text-sm font-medium text-slate-50 mb-3 md:mb-4 text-center uppercase tracking-wide">Your Bracket Summary</h3>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-slate-50">{chalk}</div>
          <div className="text-xs text-slate-500 mt-1">Chalk Picks</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-slate-50">{upsets}</div>
          <div className="text-xs text-slate-500 mt-1">Upsets</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-accent">{madnessScore}%</div>
          <div className="text-xs text-slate-500 mt-1">Chaos Score</div>
        </div>
      </div>
    </div>
  );
}
