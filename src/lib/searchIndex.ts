import { ALL_GUIDES } from '../data/guides';
import {
  ENGLISH_FLASHCARDS,
  ENGLISH_GRAMMAR_LESSONS,
  ENGLISH_PART_GUIDES,
  FLASHCARD_DECK_LABELS,
} from '../data/guides/englishRoute';
import { getAfirmacionShortLabel, MODULE_MAP, MODULES_META } from '../data/modulesMeta';
import { ALL_QUESTIONS } from '../data/questions';

export type SearchCategory = 'atajo' | 'modulo' | 'guia' | 'flashcard' | 'pregunta';

export interface SearchResult {
  id: string;
  category: SearchCategory;
  title: string;
  subtitle: string;
  badge: string;
  to: string;
}

interface SearchEntry extends SearchResult {
  normTitle: string;
  normBody: string;
}

export function normalizeSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const QUICK_LINKS: SearchResult[] = [
  {
    id: 'quick-diagnostico',
    category: 'atajo',
    title: 'Diagnóstico rápido (25 min)',
    subtitle: 'Ubica tus fortalezas y módulos prioritarios según tu carrera.',
    badge: 'Inicio rápido',
    to: '/diagnostico',
  },
  {
    id: 'quick-simulacro',
    category: 'atajo',
    title: 'Simulacro real cronometrado',
    subtitle: 'Practica en condiciones reales sin retroalimentación inmediata.',
    badge: 'Examen',
    to: '/simulacro',
  },
  {
    id: 'quick-ingles',
    category: 'atajo',
    title: 'Ruta de Inglés A1–B2',
    subtitle: '7 partes ICFES, 6 lecciones de gramática y 60 flashcards con audio.',
    badge: 'Inglés',
    to: '/ingles',
  },
  {
    id: 'quick-calendario',
    category: 'atajo',
    title: 'Calendario Saber Pro 2027',
    subtitle: 'Plan semanal (.ics), fechas clave, checklist y calculadora global.',
    badge: '2027',
    to: '/calendario',
  },
  {
    id: 'quick-plan-ics',
    category: 'atajo',
    title: 'Plan de estudio semanal y exportar (.ics)',
    subtitle: 'Importa tus sesiones de repaso a Google Calendar, Apple Calendar u Outlook.',
    badge: 'Plan',
    to: '/calendario?focus=plan',
  },
  {
    id: 'quick-express',
    category: 'atajo',
    title: 'Reto Express 5 min',
    subtitle: '5 preguntas aleatorias con opciones mezcladas para repaso rápido.',
    badge: '5 min',
    to: '/practica/express?shuffle=1&limit=5',
  },
  {
    id: 'quick-progreso',
    category: 'atajo',
    title: 'Mi Progreso y reportes exportables',
    subtitle: 'Racha, gráficas y exportación en PDF, PNG, CSV, Markdown y JSON.',
    badge: 'Reportes',
    to: '/progreso',
  },
];

let cachedEntries: SearchEntry[] | null = null;

function buildIndex(): SearchEntry[] {
  if (cachedEntries) return cachedEntries;

  const entries: SearchEntry[] = [];

  // 1. Módulos (14)
  for (const mod of MODULES_META) {
    const to =
      mod.id === 'comunicacion-escrita'
        ? '/ensayo'
        : mod.id === 'ingles'
          ? '/ingles'
          : `/modulo/${mod.id}`;
    const body = [
      mod.shortName,
      mod.description,
      mod.category === 'generica' ? 'competencia generica obligatoria' : 'modulo especifico',
      ...mod.afirmaciones.map((a) => `${a.shortLabel} ${a.label}`),
    ].join(' ');
    entries.push({
      id: `mod-${mod.id}`,
      category: 'modulo',
      title: mod.name,
      subtitle: mod.description,
      badge: mod.category === 'generica' ? 'Genérica' : 'Específica',
      to,
      normTitle: normalizeSearchText(`${mod.name} ${mod.shortName}`),
      normBody: normalizeSearchText(body),
    });
  }

  // 2. Secciones de guías de estudio
  for (const guide of ALL_GUIDES) {
    const mod = MODULE_MAP[guide.moduleId];
    const modLabel = mod?.shortName ?? guide.moduleId;
    guide.sections.forEach((sec, idx) => {
      const formulas = (sec.formulaBox ?? [])
        .map((f) => `${f.label} ${f.expression} ${f.note ?? ''}`)
        .join(' ');
      const tableText = sec.table
        ? [...sec.table.headers, ...sec.table.rows.flat()].join(' ')
        : '';
      const body = [mod?.name ?? '', sec.summary, ...sec.bullets, formulas, tableText, sec.tip ?? ''].join(
        ' '
      );
      entries.push({
        id: `guide-${guide.moduleId}-${idx}`,
        category: 'guia',
        title: sec.title,
        subtitle: `${modLabel} — ${sec.summary}`,
        badge: `Guía · ${modLabel}`,
        to: `/modulo/${guide.moduleId}?section=${idx}`,
        normTitle: normalizeSearchText(`${sec.title} ${modLabel}`),
        normBody: normalizeSearchText(body),
      });
    });
  }

  // 3. Guías de inglés (7 partes + 6 lecciones gramática)
  for (const part of ENGLISH_PART_GUIDES) {
    entries.push({
      id: `eng-part-${part.part}`,
      category: 'guia',
      title: `Inglés Parte ${part.part}: ${part.title}`,
      subtitle: part.skillTested,
      badge: `Inglés · ${part.cefrRange}`,
      to: `/ingles?tab=mapa`,
      normTitle: normalizeSearchText(`Inglés Parte ${part.part} ${part.title}`),
      normBody: normalizeSearchText([part.skillTested, part.format, ...part.strategies].join(' ')),
    });
  }

  for (const lesson of ENGLISH_GRAMMAR_LESSONS) {
    const rulesText = lesson.rules.map((r) => `${r.pattern} ${r.usage} ${r.example}`).join(' ');
    entries.push({
      id: `eng-lesson-${lesson.id}`,
      category: 'guia',
      title: lesson.title,
      subtitle: lesson.summary,
      badge: `Gramática · ${lesson.level}`,
      to: `/ingles?tab=gramatica&lesson=${lesson.id}`,
      normTitle: normalizeSearchText(lesson.title),
      normBody: normalizeSearchText(`${lesson.summary} ${rulesText} ${lesson.commonMistakes.join(' ')}`),
    });
  }

  // 4. Flashcards de inglés (60)
  for (const card of ENGLISH_FLASHCARDS) {
    const deckLabel = FLASHCARD_DECK_LABELS[card.deck];
    entries.push({
      id: `card-${card.id}`,
      category: 'flashcard',
      title: `${card.front} — ${card.translation}`,
      subtitle: card.example,
      badge: `Flashcard · ${card.level}`,
      to: `/ingles?tab=flashcards&card=${card.id}`,
      normTitle: normalizeSearchText(`${card.front} ${card.translation}`),
      normBody: normalizeSearchText(`${deckLabel} ${card.example} ${card.tip} ${card.level}`),
    });
  }

  // 5. Preguntas (232)
  for (const q of ALL_QUESTIONS) {
    const mod = MODULE_MAP[q.moduleId];
    const modLabel = mod?.shortName ?? q.moduleId;
    const afLabel = getAfirmacionShortLabel(q.moduleId, q.afirmacionId);
    const title = q.contextTitle ? `${q.contextTitle}` : q.prompt;
    const subtitle = q.contextTitle ? q.prompt : `${modLabel} · ${afLabel}`;
    const passageSnippet = (q.passage ?? '').slice(0, 320);
    const body = [
      mod?.name ?? '',
      modLabel,
      afLabel,
      q.prompt,
      passageSnippet,
      q.hint,
      q.options.map((o) => o.text).join(' '),
    ].join(' ');
    entries.push({
      id: `q-${q.id}`,
      category: 'pregunta',
      title,
      subtitle,
      badge: `Pregunta · ${modLabel}`,
      to: `/practica/${q.moduleId}?ids=${q.id}`,
      normTitle: normalizeSearchText(`${title} ${q.prompt.slice(0, 120)}`),
      normBody: normalizeSearchText(body),
    });
  }

  cachedEntries = entries;
  return entries;
}

export function searchConcepts(query: string, limit = 18): SearchResult[] {
  const normQuery = normalizeSearchText(query);
  if (!normQuery) {
    return QUICK_LINKS.slice(0, limit);
  }

  const tokens = normQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return QUICK_LINKS.slice(0, limit);
  }

  const entries = buildIndex();
  const scored: { score: number; entry: SearchResult }[] = [];

  for (const entry of entries) {
    const fullText = `${entry.normTitle} ${entry.normBody}`;
    let allPresent = true;
    for (const tok of tokens) {
      if (!fullText.includes(tok)) {
        allPresent = false;
        break;
      }
    }
    if (!allPresent) continue;

    let score = 0;
    if (entry.normTitle === normQuery) score += 100;
    else if (entry.normTitle.startsWith(normQuery)) score += 60;
    else if (entry.normTitle.includes(normQuery)) score += 45;

    for (const tok of tokens) {
      if (entry.normTitle.includes(tok)) score += 35;
      else if (entry.normBody.includes(tok)) score += 12;
    }

    // Ligero sesgo editorial para mostrar primero módulos y guías frente a preguntas individuales
    if (entry.category === 'modulo') score += 14;
    else if (entry.category === 'guia') score += 10;
    else if (entry.category === 'flashcard') score += 8;

    scored.push({
      score,
      entry: {
        id: entry.id,
        category: entry.category,
        title: entry.title,
        subtitle: entry.subtitle,
        badge: entry.badge,
        to: entry.to,
      },
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.entry);
}
