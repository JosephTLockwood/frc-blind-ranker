export default function StatBar({ label, pct, description }) {
  return (
    <div className="flex items-center justify-between gap-1.5">
      <span
        className="text-[9px] md:text-xs text-slate-400 uppercase tracking-wide truncate w-14 md:w-20 shrink-0 cursor-help"
        title={description}
      >
        {label}
      </span>
      <div className="flex-1 flex items-center gap-1">
        <div className="flex-1 h-1.5 md:h-2 rounded-full bg-surface-elevated overflow-hidden">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-[9px] md:text-xs text-slate-300 font-medium w-5 md:w-6 text-right shrink-0">{pct}</span>
      </div>
    </div>
  );
}
