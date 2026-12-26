import { useEffect } from 'react';
import { AlertTriangle, Clock, Lightbulb, Target } from 'lucide-react';
import { StudyGuide } from '../types/saberpro';

export function StudyGuideView({
  guide,
  highlightSection = null,
}: {
  guide: StudyGuide;
  highlightSection?: number | null;
}) {
  useEffect(() => {
    if (highlightSection === null) return;
    const timer = window.setTimeout(() => {
      document.getElementById(`guide-section-${highlightSection}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [highlightSection, guide.moduleId]);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-6 space-y-4">
        <p className="text-[15px] leading-relaxed font-serif text-[#1C1917] dark:text-[#EAE6DF]">
          {guide.overview}
        </p>
        <div className="grid sm:grid-cols-2 gap-3 pt-1">
          <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] p-3.5 flex items-start gap-2.5 text-xs sm:text-sm">
            <Target className="w-4 h-4 text-[#1D4ED8] dark:text-[#93C5FD] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold mb-0.5">Formato del módulo</div>
              <div className="text-[#57534E] dark:text-[#A8A29E]">{guide.examFormat}</div>
            </div>
          </div>
          <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] p-3.5 flex items-start gap-2.5 text-xs sm:text-sm">
            <Clock className="w-4 h-4 text-[#B45309] dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold mb-0.5">Manejo del tiempo</div>
              <div className="text-[#57534E] dark:text-[#A8A29E]">{guide.timeBudgetTip}</div>
            </div>
          </div>
        </div>
      </div>

      {guide.sections.map((section, idx) => {
        const isHighlighted = highlightSection === idx;
        return (
          <section
            key={idx}
            id={`guide-section-${idx}`}
            className={`scroll-mt-24 rounded-xl border bg-white dark:bg-[#191816] p-6 space-y-4 ${
              isHighlighted
                ? 'border-[#1D4ED8] border-l-[3px] border-l-[#1D4ED8]'
                : 'border-[#DFD9CE] dark:border-[#2B2926]'
            }`}
          >
            <div>
              <h3 className="font-serif text-xl font-semibold tracking-tight">{section.title}</h3>
              <p className="text-sm text-[#57534E] dark:text-[#A39E96] mt-1">{section.summary}</p>
            </div>

          {section.formulaBox && section.formulaBox.length > 0 && (
            <div className="grid sm:grid-cols-2 gap-3">
              {section.formulaBox.map((f, fi) => (
                <div
                  key={fi}
                  className="rounded-xl border border-[#1D4ED8]/20 bg-[#1D4ED8]/[0.04] dark:bg-[#1D4ED8]/10 p-3.5 space-y-1"
                >
                  <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                    {f.label}
                  </div>
                  <div className="font-mono text-sm font-bold break-words">{f.expression}</div>
                  {f.note && (
                    <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">{f.note}</div>
                  )}
                </div>
              ))}
            </div>
          )}

          {section.table && (
            <div className="overflow-x-auto rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29]">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#FAF8F5] dark:bg-[#161513] border-b border-[#E7E2DA] dark:border-[#2E2C29]">
                    {section.table.headers.map((h, hi) => (
                      <th key={hi} className="text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, ri) => (
                    <tr key={ri} className="border-b last:border-b-0 border-[#E7E2DA]/70 dark:border-[#2E2C29]/70">
                      {row.map((cell, ci) => (
                        <td key={ci} className={`px-4 py-2.5 text-sm leading-relaxed ${ci === 0 ? 'font-semibold' : 'text-[#57534E] dark:text-[#D6D3D1]'}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section.bullets.length > 0 && (
            <ul className="space-y-2.5">
              {section.bullets.map((b, bi) => (
                <li key={bi} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] mt-2 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {section.tip && (
            <div className="rounded-lg border border-[#047857]/25 border-l-[3px] border-l-[#047857] bg-[#047857]/6 dark:bg-emerald-500/10 px-4 py-3 flex items-start gap-2.5 text-sm text-[#065F46] dark:text-emerald-200">
              <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{section.tip}</span>
            </div>
          )}
        </section>
        );
      })}

      {guide.commonTraps.length > 0 && (
        <section className="rounded-2xl border border-[#BE123C]/25 bg-[#BE123C]/[0.03] dark:bg-rose-950/20 p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#BE123C] dark:text-rose-300 font-bold">
            <AlertTriangle className="w-5 h-5" />
            <span>Trampas frecuentes del ICFES y cómo evitarlas</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {guide.commonTraps.map((t, i) => (
              <div
                key={i}
                className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4 space-y-2"
              >
                <div className="text-sm font-semibold text-[#BE123C] dark:text-rose-300">
                  ✗ {t.trap}
                </div>
                <div className="text-xs leading-relaxed text-[#57534E] dark:text-[#D6D3D1]">
                  <span className="font-semibold text-[#047857] dark:text-emerald-300">✓ Cómo evitarlo: </span>
                  {t.howToAvoid}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
