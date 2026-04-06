import { useState, useEffect, useMemo } from 'react';
import { Trophy } from 'lucide-react';
import SwissResultsDisplay from './SwissResultsDisplay';
import { STAT_KEYS, STAT_LABELS, STAT_DESCRIPTIONS, TIER_COLORS } from '../data/teams';
import StatBar from './StatBar';
import { inferWeights, personalizedRanking, getScoutProfile } from '../utils/preferences';
import { computeTopoRanking } from '../utils/topoRank';

export default function RevealModal({ swissResults, swissTeams, funnyNames, allTeams, picks, onClose }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const { weights, profile, rankedTeams, topoRanking } = useMemo(() => {
    const w = inferWeights(picks || []);
    const p = getScoutProfile(w);
    const r = personalizedRanking(allTeams, w);
    const topo = computeTopoRanking(picks || [], swissTeams, w);
    return { weights: w, profile: p, rankedTeams: r, topoRanking: topo };
  }, [picks, allTeams, swissTeams]);

  const topTeam = topoRanking[0];

  return (
    <div className="fixed inset-0 bg-bg/95 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen py-4 px-3 md:py-8 md:px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-4 md:mb-8 animate-in">
            <h2 className="text-xl md:text-3xl font-bold text-slate-50 mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
              Tournament Reveal
            </h2>
            <p className="text-slate-400 text-sm">Let's see which bots you actually picked</p>
          </div>

          {topTeam && revealed && (
            <div className="text-center mb-4 md:mb-10 animate-in">
              <div className="bg-surface border border-accent rounded-xl p-3 md:p-6 inline-block">
                <div className="text-2xl md:text-4xl mb-1 md:mb-2">{funnyNames[topTeam.id]?.emoji}</div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-accent" />
                  <p className="text-accent text-xs font-medium uppercase tracking-wider">Your #1 Pick</p>
                </div>
                <p className="text-slate-500 text-sm mb-1">{funnyNames[topTeam.id]?.name}</p>
                <p className="text-xl md:text-2xl font-bold text-slate-50">
                  #{topTeam.rank} — Team {topTeam.team}
                </p>
                <span
                  className="inline-block mt-2 text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: TIER_COLORS[topTeam.tier] + '20', color: TIER_COLORS[topTeam.tier] }}
                >
                  {topTeam.tier}-Tier
                </span>
              </div>
            </div>
          )}

          {revealed && (
            <div className="animate-in">
              <TopoRankingDisplay topoRanking={topoRanking} swissResults={swissResults} funnyNames={funnyNames} />

              <div className="mt-6">
                <h3 className="text-sm font-bold text-slate-50 mb-3 text-center uppercase tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
                  Swiss Round Results
                </h3>
                <SwissResultsDisplay swissResults={swissResults} swissTeams={swissTeams} />
              </div>

              <div className="mt-6">
                <SummaryStats roundResults={swissResults.roundResults} />
              </div>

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
                    <div key={team.id} className={`bg-surface rounded-lg border px-3 py-2 ${team.personalRank <= 16 ? 'border-accent/40' : 'border-border opacity-60'}`}>
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className={`text-xs font-bold w-6 text-right shrink-0 ${team.personalRank <= 16 ? 'text-accent' : 'text-slate-500'}`}>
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

function TopoRankingDisplay({ topoRanking, swissResults, funnyNames }) {
  const { records } = swissResults;

  return (
    <div className="bg-surface rounded-xl p-4 md:p-6 border border-border">
      <h3 className="text-xs md:text-sm font-medium text-slate-50 mb-3 text-center uppercase tracking-wide">
        Your Tournament Ranking
      </h3>
      <p className="text-xs text-slate-400 text-center mb-4">
        Teams ranked by your picks — only placed below who beat them
      </p>
      <div className="space-y-1">
        {topoRanking.map(team => {
          const rec = records[team.id];
          const seedDiff = team.rank - team.topoRank;
          return (
            <div key={team.id} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-surface-elevated transition-colors">
              <span className="text-xs font-bold w-6 text-right shrink-0 text-accent">
                #{team.topoRank}
              </span>
              <span className="text-sm">{funnyNames[team.id]?.emoji}</span>
              <span className="text-sm text-slate-300 truncate min-w-0 flex-1">
                {funnyNames[team.id]?.name}
                <span className="text-slate-500 ml-1">({team.team})</span>
              </span>
              {rec && (
                <span className="text-xs text-slate-500 shrink-0">
                  {rec.wins}-{rec.losses}
                </span>
              )}
              {seedDiff !== 0 && (
                <span className={`text-[10px] font-medium shrink-0 ${seedDiff > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {seedDiff > 0 ? '+' : ''}{seedDiff}
                </span>
              )}
              <span className="text-[10px] text-slate-600 shrink-0">
                seed #{team.rank}
              </span>
            </div>
          );
        })}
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

function SummaryStats({ roundResults }) {
  let upsets = 0;
  let chalk = 0;
  let total = 0;

  for (const round of [1, 2, 3, 4]) {
    for (const { winner, loser } of (roundResults[round] || [])) {
      total++;
      if (winner.rank > loser.rank) {
        upsets++;
      } else {
        chalk++;
      }
    }
  }

  const madnessScore = total > 0 ? Math.round((upsets / total) * 100) : 0;

  return (
    <div className="bg-surface rounded-xl p-4 md:p-6 border border-border">
      <h3 className="text-xs md:text-sm font-medium text-slate-50 mb-3 md:mb-4 text-center uppercase tracking-wide">Your Tournament Summary</h3>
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
