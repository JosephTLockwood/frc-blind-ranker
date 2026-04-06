export default function ProgressBar({ current, total, roundName }) {
  const pct = (current / total) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto mb-2 sm:mb-4 md:mb-6">
      <div className="flex justify-between items-center mb-1 sm:mb-2 text-xs sm:text-sm">
        <span className="text-slate-50 font-medium">{roundName}</span>
        <span className="text-slate-400">Match {current} of {total}</span>
      </div>
      <div className="w-full bg-surface rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-accent h-1.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
