import { getEnglishCEFR, getPerformanceLevel, getPerformanceLevelLabel } from '../lib/scoring';

export function ScoreBadge({ score, isEnglish = false }: { score: number; isEnglish?: boolean }) {
  const level = getPerformanceLevel(score);
  const toneClasses =
    level === 4
      ? 'bg-[#047857]/10 text-[#047857] dark:bg-emerald-500/15 dark:text-emerald-300 border-[#047857]/30'
      : level === 3
        ? 'bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-blue-500/15 dark:text-blue-300 border-[#1D4ED8]/30'
        : level === 2
          ? 'bg-[#B45309]/10 text-[#B45309] dark:bg-amber-500/15 dark:text-amber-300 border-[#B45309]/30'
          : 'bg-[#BE123C]/10 text-[#BE123C] dark:bg-rose-500/15 dark:text-rose-300 border-[#BE123C]/30';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold border whitespace-nowrap ${toneClasses}`}
    >
      <span>{score}/300</span>
      <span className="opacity-50">·</span>
      <span>{isEnglish ? getEnglishCEFR(score) : getPerformanceLevelLabel(level)}</span>
    </span>
  );
}
