import { RubricCriterion } from '../types/saberpro';

export interface ConnectorCategoryResult {
  category: 'apertura' | 'adicion' | 'contraste' | 'causaEfecto' | 'cierre';
  label: string;
  found: string[];
}

export interface EssayAnalysis {
  wordCount: number;
  paragraphCount: number;
  sentenceCount: number;
  avgWordsPerParagraph: number;
  estimatedReadingMinutes: number;
  connectorCategories: ConnectorCategoryResult[];
  totalConnectorsFound: number;
  lengthStatus: 'corto' | 'aceptable' | 'optimo' | 'extenso';
  suggestions: string[];
}

const CONNECTOR_DICTIONARY: Record<
  ConnectorCategoryResult['category'],
  { label: string; phrases: string[] }
> = {
  apertura: {
    label: 'Apertura / Tesis',
    phrases: [
      'en primer lugar',
      'actualmente',
      'hoy en día',
      'a lo largo de',
      'frente a este panorama',
      'considero que',
      'sostengo que',
      'en este sentido',
    ],
  },
  adicion: {
    label: 'Adición / Refuerzo',
    phrases: [
      'además',
      'asimismo',
      'por otro lado',
      'igualmente',
      'sumado a ello',
      'no solo',
      'incluso',
      'en segundo lugar',
    ],
  },
  contraste: {
    label: 'Contraste / Contraargumento',
    phrases: [
      'sin embargo',
      'no obstante',
      'por el contrario',
      'aunque',
      'a pesar de',
      'mientras que',
      'pese a',
      'en cambio',
    ],
  },
  causaEfecto: {
    label: 'Causa / Consecuencia',
    phrases: [
      'por lo tanto',
      'por consiguiente',
      'debido a',
      'ya que',
      'dado que',
      'en consecuencia',
      'esto implica',
      'de modo que',
      'por ende',
    ],
  },
  cierre: {
    label: 'Cierre / Conclusión',
    phrases: [
      'en conclusión',
      'finalmente',
      'en síntesis',
      'en definitiva',
      'para concluir',
      'en resumen',
      'todo lo anterior',
    ],
  },
};

function normalizeText(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

export function analyzeEssay(rawText: string): EssayAnalysis {
  const trimmed = rawText.trim();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  const paragraphs = trimmed
    ? trimmed
        .split(/\n\s*\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];
  const paragraphCount = paragraphs.length;

  const sentences = trimmed
    ? trimmed
        .split(/[.!?]+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 2)
    : [];
  const sentenceCount = sentences.length;

  const avgWordsPerParagraph = paragraphCount > 0 ? Math.round(wordCount / paragraphCount) : 0;
  const estimatedReadingMinutes = wordCount > 0 ? Math.max(1, Math.round(wordCount / 200)) : 0;

  const normalized = normalizeText(trimmed);

  const connectorCategories: ConnectorCategoryResult[] = (
    Object.keys(CONNECTOR_DICTIONARY) as ConnectorCategoryResult['category'][]
  ).map((category) => {
    const def = CONNECTOR_DICTIONARY[category];
    const found = def.phrases.filter((phrase) => {
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?:^|[^a-záéíóúüñ])${escaped}(?:$|[^a-záéíóúüñ])`, 'i');
      return regex.test(normalized);
    });
    return { category, label: def.label, found };
  });

  const totalConnectorsFound = connectorCategories.reduce((sum, c) => sum + c.found.length, 0);

  let lengthStatus: EssayAnalysis['lengthStatus'] = 'corto';
  if (wordCount >= 320 && wordCount <= 600) lengthStatus = 'optimo';
  else if (wordCount >= 220 && wordCount < 320) lengthStatus = 'aceptable';
  else if (wordCount > 600) lengthStatus = 'extenso';

  const suggestions: string[] = [];
  if (wordCount < 220) {
    suggestions.push('Apunta a entre 320 y 550 palabras para desarrollar tesis, argumentos, contraargumento y cierre.');
  } else if (wordCount > 650) {
    suggestions.push('Tu texto es extenso: verifica que cada párrafo aporte un argumento nuevo sin repetir ideas.');
  }
  if (paragraphCount < 4) {
    suggestions.push('Organiza el texto en al menos 4 párrafos (introducción, 2 argumentos/contraargumento y conclusión).');
  }
  const hasContrast = connectorCategories.find((c) => c.category === 'contraste')?.found.length ?? 0;
  if (hasContrast === 0 && wordCount > 50) {
    suggestions.push('Incluye un contraargumento o matiz usando conectores como "sin embargo", "aunque" o "no obstante".');
  }
  const hasConclusion = connectorCategories.find((c) => c.category === 'cierre')?.found.length ?? 0;
  if (hasConclusion === 0 && paragraphCount >= 3) {
    suggestions.push('Refuerza tu párrafo final con un conector de cierre ("en conclusión", "en síntesis").');
  }

  return {
    wordCount,
    paragraphCount,
    sentenceCount,
    avgWordsPerParagraph,
    estimatedReadingMinutes,
    connectorCategories,
    totalConnectorsFound,
    lengthStatus,
    suggestions,
  };
}

export function calculateRubricTotal(
  rubricScores: Partial<Record<RubricCriterion['id'], 1 | 2 | 3 | 4>>
): { average: number; estimatedScore300: number; completed: number } {
  const values = Object.values(rubricScores).filter((v): v is 1 | 2 | 3 | 4 => typeof v === 'number');
  if (values.length === 0) {
    return { average: 0, estimatedScore300: 0, completed: 0 };
  }
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  // Mapeo orientativo de nivel 1–4 a escala 0–300
  const estimatedScore300 = Math.round(((avg - 0.5) / 3.5) * 260 + 40);
  return {
    average: Number(avg.toFixed(2)),
    estimatedScore300: Math.max(0, Math.min(300, estimatedScore300)),
    completed: values.length,
  };
}
