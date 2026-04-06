import { useReducer, useMemo } from 'react';
import MatchupCard from './components/MatchupCard';
import ProgressBar from './components/ProgressBar';
import RoundHeader from './components/RoundHeader';
import RevealModal from './components/RevealModal';
import RankingsView from './components/RankingsView';
import { ROUND_NAMES, bracketTeams } from './data/teams';
import { assignFunnyNames } from './utils/funnyNames';
import { getSwissRound1Matchups, buildSwissRoundMatchups, initRecords, updateRecords } from './utils/swiss';
import teams from './data/teams';

const SCREENS = {
  LANDING: 'landing',
  RANKINGS: 'rankings',
  PICKING: 'picking',
  ROUND_TRANSITION: 'round_transition',
  REVEAL: 'reveal',
};

const TOTAL_ROUNDS = 4;

function initState() {
  const round1Matchups = getSwissRound1Matchups(bracketTeams);
  const funnyNames = assignFunnyNames(teams);
  const records = initRecords(bracketTeams);
  return {
    screen: SCREENS.LANDING,
    currentRound: 1,
    matchupIndex: 0,
    matchups: { 1: round1Matchups },
    roundResults: { 1: [], 2: [], 3: [], 4: [] },
    records,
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

      const newRoundResults = {
        ...state.roundResults,
        [round]: [...state.roundResults[round], { winner, loser }],
      };
      const newRecords = updateRecords(state.records, [{ winner, loser }]);
      const newPicks = [...state.picks, { chosen: winner, rejected: loser }];
      const nextIdx = state.matchupIndex + 1;
      const roundMatchups = state.matchups[round];

      // More matchups in this round
      if (nextIdx < roundMatchups.length) {
        return {
          ...state,
          matchupIndex: nextIdx,
          roundResults: newRoundResults,
          records: newRecords,
          picks: newPicks,
        };
      }

      // Round complete
      const nextRound = round + 1;

      // All rounds done → reveal
      if (nextRound > TOTAL_ROUNDS) {
        return {
          ...state,
          screen: SCREENS.REVEAL,
          roundResults: newRoundResults,
          records: newRecords,
          picks: newPicks,
        };
      }

      // Build next round matchups using Swiss pairing
      const nextMatchups = buildSwissRoundMatchups(bracketTeams, newRecords);

      return {
        ...state,
        screen: SCREENS.ROUND_TRANSITION,
        currentRound: nextRound,
        matchupIndex: 0,
        matchups: { ...state.matchups, [nextRound]: nextMatchups },
        roundResults: newRoundResults,
        records: newRecords,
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

  const totalPicks = state.picks.length;

  const swissResults = useMemo(() => ({
    roundResults: state.roundResults,
    records: state.records,
  }), [state.roundResults, state.records]);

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
        swissResults={swissResults}
        swissTeams={bracketTeams}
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
            {totalPicks} / 32 picks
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
              records={state.records}
              currentRound={state.currentRound}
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
