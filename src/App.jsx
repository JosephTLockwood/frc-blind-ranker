import { useReducer, useMemo } from 'react';
import MatchupCard from './components/MatchupCard';
import ProgressBar from './components/ProgressBar';
import RoundHeader from './components/RoundHeader';
import RevealModal from './components/RevealModal';
import RankingsView from './components/RankingsView';
import { getFirstRoundMatchups, ROUND_NAMES, bracketTeams } from './data/teams';
import { assignFunnyNames } from './utils/funnyNames';
import teams from './data/teams';

const SCREENS = {
  LANDING: 'landing',
  RANKINGS: 'rankings',
  PICKING: 'picking',
  ROUND_TRANSITION: 'round_transition',
  REVEAL: 'reveal',
};

function buildNextRoundMatchups(winners) {
  const matchups = [];
  for (let i = 0; i < winners.length; i += 2) {
    if (winners[i + 1]) {
      const swap = Math.random() < 0.5;
      matchups.push({ teamA: swap ? winners[i + 1] : winners[i], teamB: swap ? winners[i] : winners[i + 1] });
    }
  }
  return matchups;
}

function initState() {
  const firstRound = getFirstRoundMatchups();
  const funnyNames = assignFunnyNames(teams);
  return {
    screen: SCREENS.LANDING,
    currentRound: 32,
    matchupIndex: 0,
    matchups: { 32: firstRound },
    winners: { 32: [], 16: [], 8: [], 4: [], 2: [] },
    losers: { 32: [], 16: [], 8: [], 4: [], 2: [] },
    picks: [],
    funnyNames,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'VIEW_RANKINGS':
      return { ...state, screen: SCREENS.RANKINGS };

    case 'START_BRACKET':
      return { ...state, screen: SCREENS.PICKING };

    case 'PICK': {
      const { winner, loser } = action;
      const round = state.currentRound;
      const newWinners = { ...state.winners, [round]: [...state.winners[round], winner] };
      const newLosers = { ...state.losers, [round]: [...state.losers[round], loser] };
      const newPicks = [...state.picks, { chosen: winner, rejected: loser }];
      const nextIdx = state.matchupIndex + 1;
      const roundMatchups = state.matchups[round];

      if (nextIdx < roundMatchups.length) {
        return { ...state, matchupIndex: nextIdx, winners: newWinners, losers: newLosers, picks: newPicks };
      }

      const nextRound = round / 2;

      if (nextRound < 2) {
        return {
          ...state,
          screen: SCREENS.REVEAL,
          winners: newWinners,
          losers: newLosers,
          picks: newPicks,
        };
      }

      const nextMatchups = buildNextRoundMatchups(newWinners[round]);

      return {
        ...state,
        screen: SCREENS.ROUND_TRANSITION,
        currentRound: nextRound,
        matchupIndex: 0,
        matchups: { ...state.matchups, [nextRound]: nextMatchups },
        winners: newWinners,
        losers: newLosers,
        picks: newPicks,
      };
    }

    case 'CONTINUE_ROUND':
      return { ...state, screen: SCREENS.PICKING };

    case 'RESET':
      return initState();

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, null, initState);

  const currentMatchup = state.matchups[state.currentRound]?.[state.matchupIndex];
  const totalInRound = state.matchups[state.currentRound]?.length || 0;
  const roundName = ROUND_NAMES[state.currentRound];

  const totalPicks = Object.values(state.winners).reduce((sum, arr) => sum + arr.length, 0);

  const bracketResults = useMemo(() => {
    const results = {};
    for (const round of [32, 16, 8, 4, 2]) {
      results[round] = state.winners[round];
      results[`${round}_losers`] = state.losers[round];
    }
    return results;
  }, [state.winners, state.losers]);

  if (state.screen === SCREENS.LANDING) {
    return <LandingScreen onStart={() => dispatch({ type: 'VIEW_RANKINGS' })} />;
  }

  if (state.screen === SCREENS.RANKINGS) {
    return (
      <RankingsView
        teams={teams}
        bracketTeams={bracketTeams}
        funnyNames={state.funnyNames}
        onStartBracket={() => dispatch({ type: 'START_BRACKET' })}
      />
    );
  }

  if (state.screen === SCREENS.ROUND_TRANSITION) {
    return (
      <RoundHeader
        roundName={ROUND_NAMES[state.currentRound]}
        onContinue={() => dispatch({ type: 'CONTINUE_ROUND' })}
      />
    );
  }

  if (state.screen === SCREENS.REVEAL) {
    return (
      <RevealModal
        bracketResults={bracketResults}
        funnyNames={state.funnyNames}
        allTeams={teams}
        picks={state.picks}
        onClose={() => dispatch({ type: 'RESET' })}
      />
    );
  }

  return (
    <div className="h-dvh flex flex-col overflow-hidden">
      <header className="py-2 px-3 border-b border-border">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-50 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
            <img src="/logo.png" alt="" className="w-6 h-6 rounded-full" />
            <span><span className="text-accent">Blind</span> Bot Bracket</span>
          </h1>
          <div className="text-sm text-slate-400">
            {totalPicks} / 31 picks
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-3 py-2 min-h-0">
        <div className="shrink-0 w-full max-w-3xl mx-auto">
          <ProgressBar
            current={state.matchupIndex + 1}
            total={totalInRound}
            roundName={roundName}
          />
        </div>

        {currentMatchup && (
          <div className="flex-1 min-h-0">
            <MatchupCard
              key={`${state.currentRound}-${state.matchupIndex}`}
              teamA={currentMatchup.teamA}
              teamB={currentMatchup.teamB}
              funnyNames={state.funnyNames}
              onPick={(winner) => {
                const loser = winner.id === currentMatchup.teamA.id
                  ? currentMatchup.teamB
                  : currentMatchup.teamA;
                dispatch({ type: 'PICK', winner, loser });
              }}
            />
          </div>
        )}

        <p className="shrink-0 mt-1 text-slate-500 text-xs text-center">
          Pick the bot with better stats. No team numbers, no bias — just data.
        </p>
      </main>
    </div>
  );
}

function LandingScreen({ onStart }) {
  return (
    <div className="h-dvh flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <img src="/logo.png" alt="Blind Bot Bracket" className="w-24 h-24 mx-auto mb-6 drop-shadow-lg rounded-full" />
        <h1 className="text-3xl font-bold text-slate-50 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
          <span className="text-accent">Blind</span> Bot Bracket
        </h1>
        <p className="text-slate-400 text-sm mb-8">
          Pick winners using stats alone — no team numbers, no bias.
        </p>
        <button
          onClick={onStart}
          className="bg-accent hover:bg-accent-hover text-slate-950 font-medium py-2.5 px-8 rounded-lg text-sm transition-colors"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
