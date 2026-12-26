export interface SpeakOptions {
  rate?: number;
  lang?: 'en-US' | 'en-GB';
  onStart?: () => void;
  onEnd?: () => void;
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeech(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignorar errores en navegadores con políticas restrictivas de síntesis de voz
  }
}

export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/\[\d+\]/g, ' blank ')
    .replace(/_{2,}/g, ' blank ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakEnglish(text: string, options: SpeakOptions = {}): boolean {
  if (!isSpeechSupported()) return false;
  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) return false;

  const lang = options.lang ?? 'en-US';
  const rate = options.rate ?? 0.95;

  try {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(cleaned);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices?.() ?? [];
    const preferred =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ??
      voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase())) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (preferred) {
      utterance.voice = preferred;
    }

    utterance.onstart = () => options.onStart?.();
    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onEnd?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options.onEnd?.();
    return false;
  }
}
