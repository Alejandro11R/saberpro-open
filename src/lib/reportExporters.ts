import { CAREER_MAP } from '../data/careers';
import { getAfirmacionShortLabel, MODULES_META } from '../data/modulesMeta';
import { ALL_QUESTIONS, getQuestionsByModule } from '../data/questions';
import {
  CareerId,
  ExamSessionRecord,
  ModuleCategory,
  ModuleId,
  UserProgress,
} from '../types/saberpro';
import { calculateCurrentStreak } from './activity';
import {
  calculateGlobalScore,
  calculateModuleScore,
  formatDuration,
  GENERIC_EXAM_MODULE_IDS,
  getEnglishCEFR,
  getPerformanceLevel,
  getPerformanceLevelLabel,
} from './scoring';

export interface ModuleReportRow {
  moduleId: ModuleId;
  name: string;
  shortName: string;
  category: ModuleCategory;
  answered: number;
  correct: number;
  totalBank: number;
  accuracyPercent: number;
  estimatedScore: number | null;
  levelLabel: string;
}

export interface AfirmacionWeaknessRow {
  moduleId: ModuleId;
  moduleName: string;
  afirmacionId: string;
  label: string;
  correct: number;
  answered: number;
  accuracyPercent: number;
}

export interface ProgressSummary {
  generatedAt: string;
  careerName: string;
  globalEstimatedScore: number | null;
  globalLevelLabel: string;
  englishCEFR: string | null;
  totalAnswered: number;
  totalBankQuestions: number;
  overallMasteryPercent: number;
  flashcardsMastered: number;
  essaysCount: number;
  errorQueueCount: number;
  currentStreak: number;
  modules: ModuleReportRow[];
  weakestAfirmaciones: AfirmacionWeaknessRow[];
}

export function buildProgressSummary(progress: UserProgress): ProgressSummary {
  const careerId: CareerId = progress.careerId ?? 'solo-genericas';
  const careerName = CAREER_MAP[careerId]?.name ?? 'Todas las carreras (Solo Genéricas)';

  const modules: ModuleReportRow[] = MODULES_META.map((mod) => {
    if (mod.id === 'comunicacion-escrita') {
      const latestEssay = progress.essays[0];
      let estimatedScore: number | null = null;
      if (latestEssay) {
        const vals = Object.values(latestEssay.rubricScores).filter(
          (v): v is 1 | 2 | 3 | 4 => typeof v === 'number'
        );
        if (vals.length > 0) {
          const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
          estimatedScore = Math.round(((avg - 0.5) / 3.5) * 260 + 40);
        }
      }
      return {
        moduleId: mod.id,
        name: mod.name,
        shortName: mod.shortName,
        category: mod.category,
        answered: progress.essays.length,
        correct: progress.essays.length,
        totalBank: 8,
        accuracyPercent: progress.essays.length > 0 ? Math.min(100, progress.essays.length * 25) : 0,
        estimatedScore,
        levelLabel:
          estimatedScore !== null
            ? getPerformanceLevelLabel(getPerformanceLevel(estimatedScore))
            : 'Sin evaluar',
      };
    }

    const qs = getQuestionsByModule(mod.id);
    let answered = 0;
    let correct = 0;
    for (const q of qs) {
      const qp = progress.questions[q.id];
      if (qp && qp.attempts > 0) {
        answered += 1;
        if (qp.lastWasCorrect) correct += 1;
      }
    }
    const accuracyPercent = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const estimatedScore = answered > 0 ? calculateModuleScore(correct, answered) : null;
    let levelLabel = 'Sin iniciar';
    if (estimatedScore !== null) {
      levelLabel =
        mod.id === 'ingles'
          ? `MCER ${getEnglishCEFR(estimatedScore)}`
          : getPerformanceLevelLabel(getPerformanceLevel(estimatedScore));
    }

    return {
      moduleId: mod.id,
      name: mod.name,
      shortName: mod.shortName,
      category: mod.category,
      answered,
      correct,
      totalBank: qs.length,
      accuracyPercent,
      estimatedScore,
      levelLabel,
    };
  });

  const genericScores: number[] = [];
  for (const id of GENERIC_EXAM_MODULE_IDS) {
    const row = modules.find((m) => m.moduleId === id);
    if (row && row.estimatedScore !== null) genericScores.push(row.estimatedScore);
  }
  const ceRow = modules.find((m) => m.moduleId === 'comunicacion-escrita');
  if (ceRow && ceRow.estimatedScore !== null) genericScores.push(ceRow.estimatedScore);

  const globalEstimatedScore = calculateGlobalScore(genericScores);
  const globalLevelLabel =
    globalEstimatedScore !== null
      ? getPerformanceLevelLabel(getPerformanceLevel(globalEstimatedScore))
      : 'Sin datos';

  const englishRow = modules.find((m) => m.moduleId === 'ingles');
  const englishCEFR =
    englishRow && englishRow.estimatedScore !== null
      ? getEnglishCEFR(englishRow.estimatedScore)
      : null;

  const totalAnswered = ALL_QUESTIONS.filter((q) => (progress.questions[q.id]?.attempts ?? 0) > 0).length;
  const totalCorrectLatest = ALL_QUESTIONS.filter((q) => progress.questions[q.id]?.lastWasCorrect).length;
  const overallMasteryPercent =
    ALL_QUESTIONS.length > 0 ? Math.round((totalCorrectLatest / ALL_QUESTIONS.length) * 100) : 0;

  const errorQueueCount = Object.values(progress.questions).filter((p) => p.inErrorQueue).length;

  const buckets: Record<string, AfirmacionWeaknessRow> = {};
  for (const q of ALL_QUESTIONS) {
    const qp = progress.questions[q.id];
    if (!qp || qp.attempts === 0) continue;
    const k = `${q.moduleId}::${q.afirmacionId}`;
    if (!buckets[k]) {
      const mod = modules.find((m) => m.moduleId === q.moduleId);
      buckets[k] = {
        moduleId: q.moduleId,
        moduleName: mod?.shortName ?? q.moduleId,
        afirmacionId: q.afirmacionId,
        label: getAfirmacionShortLabel(q.moduleId, q.afirmacionId),
        correct: 0,
        answered: 0,
        accuracyPercent: 0,
      };
    }
    buckets[k].answered += 1;
    if (qp.lastWasCorrect) buckets[k].correct += 1;
  }

  const weakestAfirmaciones = Object.values(buckets)
    .map((b) => ({
      ...b,
      accuracyPercent: b.answered > 0 ? Math.round((b.correct / b.answered) * 100) : 0,
    }))
    .filter((b) => b.accuracyPercent < 100)
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent || b.answered - a.answered)
    .slice(0, 5);

  return {
    generatedAt: new Date().toISOString(),
    careerName,
    globalEstimatedScore,
    globalLevelLabel,
    englishCEFR,
    totalAnswered,
    totalBankQuestions: ALL_QUESTIONS.length,
    overallMasteryPercent,
    flashcardsMastered: progress.flashcardsMastered.length,
    essaysCount: progress.essays.length,
    errorQueueCount,
    currentStreak: calculateCurrentStreak(progress.dailyActivity),
    modules,
    weakestAfirmaciones,
  };
}

function csvCell(val: string | number | null | undefined): string {
  const s = val === null || val === undefined ? '' : String(val);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function generateCsvReport(summary: ProgressSummary, examHistory: ExamSessionRecord[]): string {
  const lines: string[] = [];
  lines.push(['SaberPro Open - Reporte de Progreso'].map(csvCell).join(','));
  lines.push(['Fecha', new Date(summary.generatedAt).toLocaleDateString('es-CO')].map(csvCell).join(','));
  lines.push(['Carrera / Perfil', summary.careerName].map(csvCell).join(','));
  lines.push(
    ['Puntaje Global Estimado (0-300)', summary.globalEstimatedScore ?? 'Sin datos', summary.globalLevelLabel]
      .map(csvCell)
      .join(',')
  );
  lines.push(['Racha (días)', summary.currentStreak].map(csvCell).join(','));
  lines.push(['Preguntas respondidas', `${summary.totalAnswered}/${summary.totalBankQuestions}`].map(csvCell).join(','));
  lines.push(['Flashcards dominadas', `${summary.flashcardsMastered}/60`].map(csvCell).join(','));
  lines.push(['Ensayos guardados', summary.essaysCount].map(csvCell).join(','));
  lines.push('');

  lines.push(['Módulo', 'Categoría', 'Respondidas', 'Correctas', 'Total Banco', '% Acierto', 'Puntaje Est.', 'Nivel'].map(csvCell).join(','));
  for (const m of summary.modules) {
    lines.push(
      [
        m.name,
        m.category === 'generica' ? 'Genérica' : 'Específica',
        m.answered,
        m.correct,
        m.totalBank,
        `${m.accuracyPercent}%`,
        m.estimatedScore ?? '—',
        m.levelLabel,
      ]
        .map(csvCell)
        .join(',')
    );
  }

  if (examHistory.length > 0) {
    lines.push('');
    lines.push(['Historial de Simulacros'].map(csvCell).join(','));
    lines.push(['Fecha', 'Modo', 'Correctas', 'Total', 'Duración', 'Puntaje Global Est.'].map(csvCell).join(','));
    for (const h of examHistory) {
      lines.push(
        [
          new Date(h.createdAt).toLocaleDateString('es-CO'),
          h.mode,
          h.totalCorrect,
          h.totalQuestions,
          formatDuration(h.durationSeconds),
          h.globalEstimatedScore ?? '—',
        ]
          .map(csvCell)
          .join(',')
      );
    }
  }

  return '\uFEFF' + lines.join('\r\n');
}

export function generateMarkdownReport(
  summary: ProgressSummary,
  examHistory: ExamSessionRecord[]
): string {
  const dateStr = new Date(summary.generatedAt).toLocaleDateString('es-CO');
  const lines: string[] = [
    `# Reporte de Progreso — SaberPro Open`,
    '',
    `- **Fecha:** ${dateStr}`,
    `- **Carrera / Perfil:** ${summary.careerName}`,
    `- **Puntaje Global Estimado:** ${summary.globalEstimatedScore ?? '—'} / 300 (${summary.globalLevelLabel})`,
    `- **Nivel MCER Inglés estimado:** ${summary.englishCEFR ?? 'Sin datos'}`,
    `- **Racha actual:** ${summary.currentStreak} día(s)`,
    `- **Banco practicado:** ${summary.totalAnswered} / ${summary.totalBankQuestions} (${summary.overallMasteryPercent}% dominado)`,
    `- **Flashcards dominadas:** ${summary.flashcardsMastered} / 60`,
    `- **Ensayos guardados:** ${summary.essaysCount}`,
    `- **Errores pendientes:** ${summary.errorQueueCount}`,
    '',
    `## Desempeño por Módulo`,
    '',
    '| Módulo | Tipo | Respondidas | % Acierto | Puntaje Est. | Nivel |',
    '|---|---|---:|---:|---:|---|',
    ...summary.modules.map(
      (m) =>
        `| ${m.name} | ${m.category === 'generica' ? 'Genérica' : 'Específica'} | ${m.answered}/${m.totalBank} | ${m.accuracyPercent}% | ${m.estimatedScore ?? '—'} | ${m.levelLabel} |`
    ),
  ];

  if (summary.weakestAfirmaciones.length > 0) {
    lines.push('', '## Afirmaciones prioritarias para reforzar', '');
    for (const w of summary.weakestAfirmaciones) {
      lines.push(`- **${w.moduleName} — ${w.label}:** ${w.correct}/${w.answered} (${w.accuracyPercent}%)`);
    }
  }

  if (examHistory.length > 0) {
    lines.push('', '## Historial de Simulacros', '', '| Fecha | Modo | Aciertos | Tiempo | Global Est. |', '|---|---|---:|---:|---:|');
    for (const h of examHistory.slice(0, 15)) {
      lines.push(
        `| ${new Date(h.createdAt).toLocaleDateString('es-CO')} | ${h.mode} | ${h.totalCorrect}/${h.totalQuestions} | ${formatDuration(h.durationSeconds)} | ${h.globalEstimatedScore ?? '—'} / 300 |`
      );
    }
  }

  lines.push(
    '',
    '---',
    '> *Estimación orientativa proporcional en escala 0–300 generada localmente en [SaberPro Open](https://alejandro11r.github.io/saberpro-open/).*'
  );

  return lines.join('\n');
}

export async function generateShareCardPng(summary: ProgressSummary): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Background paper
  ctx.fillStyle = '#FAF8F5';
  ctx.fillRect(0, 0, 1200, 630);

  // Subtle top bar accent
  ctx.fillStyle = '#1D4ED8';
  ctx.fillRect(0, 0, 1200, 12);

  // Decorative panel right
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#E7E2DA';
  ctx.lineWidth = 2;
  roundRect(ctx, 640, 66, 500, 498, 24);
  ctx.fill();
  ctx.stroke();

  // Brand header
  ctx.fillStyle = '#1D4ED8';
  ctx.font = 'bold 26px system-ui, -apple-system, sans-serif';
  ctx.fillText('SaberPro Open', 68, 96);

  ctx.fillStyle = '#57534E';
  ctx.font = '18px system-ui, -apple-system, sans-serif';
  ctx.fillText('Resumen de preparación · ' + new Date(summary.generatedAt).toLocaleDateString('es-CO'), 68, 128);

  // Career label
  ctx.fillStyle = '#1C1917';
  ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(truncateText(summary.careerName, 36), 68, 195);

  // Score highlight
  ctx.fillStyle = '#1D4ED8';
  ctx.font = '800 108px ui-monospace, monospace';
  ctx.fillText(summary.globalEstimatedScore !== null ? String(summary.globalEstimatedScore) : '—', 64, 325);

  ctx.fillStyle = '#57534E';
  ctx.font = 'bold 28px ui-monospace, monospace';
  ctx.fillText('/ 300 est.', 280, 322);

  ctx.fillStyle = '#047857';
  ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
  ctx.fillText(summary.globalLevelLabel, 68, 372);

  // Compact stats row
  const miniStats = [
    { label: 'Racha', value: `${summary.currentStreak} día(s)` },
    { label: 'Respondidas', value: `${summary.totalAnswered}/${summary.totalBankQuestions}` },
    { label: 'Flashcards', value: `${summary.flashcardsMastered}/60` },
  ];
  miniStats.forEach((st, i) => {
    const x = 68 + i * 180;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E7E2DA';
    ctx.lineWidth = 1.5;
    roundRect(ctx, x, 420, 164, 88, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#57534E';
    ctx.font = '15px system-ui, -apple-system, sans-serif';
    ctx.fillText(st.label, x + 16, 452);

    ctx.fillStyle = '#1C1917';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText(st.value, x + 16, 488);
  });

  // Footer link
  ctx.fillStyle = '#57534E';
  ctx.font = '16px ui-monospace, monospace';
  ctx.fillText('alejandro11r.github.io/saberpro-open  ·  Open Source (MIT)', 68, 562);

  // Right panel: Generic modules bars
  ctx.fillStyle = '#1C1917';
  ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('Competencias Genéricas', 678, 118);

  const generics = summary.modules.filter((m) => m.category === 'generica');
  generics.forEach((m, i) => {
    const y = 166 + i * 74;
    ctx.fillStyle = '#1C1917';
    ctx.font = '600 17px system-ui, -apple-system, sans-serif';
    ctx.fillText(m.shortName, 678, y);

    ctx.fillStyle = '#57534E';
    ctx.font = 'bold 16px ui-monospace, monospace';
    const scoreTxt = m.estimatedScore !== null ? `${m.estimatedScore}/300` : 'Sin iniciar';
    ctx.textAlign = 'right';
    ctx.fillText(scoreTxt, 1102, y);
    ctx.textAlign = 'left';

    // Track
    ctx.fillStyle = '#E7E2DA';
    roundRect(ctx, 678, y + 14, 424, 16, 8);
    ctx.fill();

    // Fill
    const ratio = m.estimatedScore !== null ? Math.max(0.03, m.estimatedScore / 300) : 0;
    if (ratio > 0) {
      ctx.fillStyle =
        m.estimatedScore! >= 191
          ? '#047857'
          : m.estimatedScore! >= 156
            ? '#1D4ED8'
            : m.estimatedScore! >= 126
              ? '#B45309'
              : '#BE123C';
      roundRect(ctx, 678, y + 14, Math.round(424 * ratio), 16, 8);
      ctx.fill();
    }
  });

  if (summary.englishCEFR) {
    ctx.fillStyle = '#0369A1';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText(`Inglés estimado: MCER ${summary.englishCEFR}`, 678, 536);
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

function truncateText(text: string, max: number): string {
  return text.length > max ? text.slice(0, max - 1) + '…' : text;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
