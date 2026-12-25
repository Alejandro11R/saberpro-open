import { getEnglishCEFR, getPerformanceLevel, getPerformanceLevelLabel } from '../lib/scoring';

export function ScoreBadge({ score, isEnglish = false }: { score: number; isEnglish?: boolean }) {
  const level = getPerformanceLevel(score);
  const toneClasses =
    level === 4
      ? 'bg-[#047857]/12 text-[#047857] dark:bg-emerald-500/20 dark:text-emerald-300 border-[#047857]/25'
      : level === 3
        ? 'bg-[#1D4ED8]/10 text-[#1D4ED8] dark:bg-blue-500/20 dark:text-blue-300 border-[#1D4ED8]/25'
        : level === 2
          ? 'bg-[#B45309]/12 text-[#B45309] dark:bg-amber-500/20 dark:text-amber-300 border-[#B45309]/25'
          : 'bg-[#BE123C]/12 text-[#BE123C] dark:bg-rose-500/20 dark:text-rose-300 border-[#BE123C]/25';

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${toneClasses}`}>
      <span className="font-mono">{score}/300</span>
      <span className="opacity-60">·</span>
      <span>{isEnglish ? `MCER ${getEnglishCEFR(score)}` : getPerformanceLevelLabel(level)}</span>
    </span>
  );
}
