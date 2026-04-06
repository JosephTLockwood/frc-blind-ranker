import { ROUND_NAMES } from '../data/teams';

function MatchupCell({ top, bottom, winnerId }) {
  if (!top || !bottom) return null;
  const topWon = top.id === winnerId;
  const bottomWon = bottom.id === winnerId;
  return (
    <div className="bg-surface rounded border border-border text-xs min-w-[120px]">
      <div className="flex items-center gap-1 px-1.5 py-[3px] border-b border-border">
        <span className={`w-5 text-right shrink-0 ${topWon ? 'text-slate-500' : 'text-slate-700'}`}>#{top.rank}</span>
        <span className={`truncate ${topWon ? 'font-medium text-accent' : 'text-slate-600'}`}>Team {top.team}</span>
      </div>
      <div className="flex items-center gap-1 px-1.5 py-[3px]">
        <span className={`w-5 text-right shrink-0 ${bottomWon ? 'text-slate-500' : 'text-slate-700'}`}>#{bottom.rank}</span>
        <span className={`truncate ${bottomWon ? 'font-medium text-accent' : 'text-slate-600'}`}>Team {bottom.team}</span>
      </div>
    </div>
  );
}

function ConnectorColumn({ pairCount }) {
  return (
    <div className="flex flex-col w-5 shrink-0">
      {Array.from({ length: pairCount }).map((_, i) => (
        <div key={i} className="flex-1 flex flex-col">
          <div className="flex-1 border-b-2 border-r-2 border-slate-700 rounded-br-sm" />
          <div className="flex-1 border-t-2 border-r-2 border-slate-700 rounded-tr-sm" />
        </div>
      ))}
    </div>
  );
}

function extractBracketData(bracketResults) {
  const rounds = [32, 16, 8, 4, 2];
  const data = {};

  for (const round of rounds) {
    const winners = bracketResults[round] || [];
    const losers = bracketResults[`${round}_losers`] || [];
    const matchups = [];

    for (let i = 0; i < winners.length; i++) {
      const winner = winners[i];
      const loser = losers[i];
      if (winner && loser) {
        const topIsHigherRank = winner.rank < loser.rank;
        matchups.push({
          top: topIsHigherRank ? winner : loser,
          bottom: topIsHigherRank ? loser : winner,
          winnerId: winner.id,
        });
      }
    }
    data[round] = matchups;
  }

  return data;
}

/* Mobile: compact list */
function MobileBracketList({ bracketResults }) {
  const data = extractBracketData(bracketResults);

  return (
    <div className="space-y-3">
      {[32, 16, 8, 4, 2].map(round => (
        data[round]?.length > 0 && (
          <div key={round}>
            <h4 className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">{ROUND_NAMES[round]}</h4>
            <div className="grid grid-cols-2 gap-1.5">
              {data[round].map((m, i) => (
                <MatchupCell key={i} top={m.top} bottom={m.bottom} winnerId={m.winnerId} />
              ))}
            </div>
          </div>
        )
      ))}
    </div>
  );
}

/* Desktop: bracket tree */
function DesktopBracketTree({ bracketResults }) {
  const data = extractBracketData(bracketResults);
  const rounds = [32, 16, 8, 4, 2].filter(r => data[r]?.length > 0);

  return (
    <div className="overflow-x-auto bracket-scroll -mx-4 px-4 pb-2">
      <div className="flex items-stretch min-w-[830px] mx-auto w-fit" style={{ height: 880 }}>
        {rounds.map((round, idx) => (
          <div key={round} className="flex">
            <div className="flex flex-col justify-around w-[130px] shrink-0">
              {data[round].map((m, i) => (
                <MatchupCell key={i} top={m.top} bottom={m.bottom} winnerId={m.winnerId} />
              ))}
            </div>
            {idx < rounds.length - 1 && (
              <ConnectorColumn pairCount={Math.ceil(data[round].length / 2)} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BracketDisplay({ bracketResults }) {
  const data = extractBracketData(bracketResults);
  const rounds = [32, 16, 8, 4, 2].filter(r => data[r]?.length > 0);

  return (
    <div>
      {/* Round labels for desktop */}
      <div className="hidden md:flex gap-0 mb-2 overflow-x-auto bracket-scroll -mx-4 px-4">
        <div className="min-w-[680px] flex mx-auto w-fit">
          {rounds.map((round, i) => (
            <div key={round} className="flex">
              <div className="w-[130px] shrink-0">
                <span className="text-[10px] text-slate-500 uppercase tracking-wide">{ROUND_NAMES[round]}</span>
              </div>
              {i < rounds.length - 1 && <div className="w-5 shrink-0" />}
            </div>
          ))}
        </div>
      </div>

      <div className="md:hidden">
        <MobileBracketList bracketResults={bracketResults} />
      </div>
      <div className="hidden md:block">
        <DesktopBracketTree bracketResults={bracketResults} />
      </div>
    </div>
  );
}
