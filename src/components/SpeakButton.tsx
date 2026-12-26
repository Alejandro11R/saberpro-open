import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { isSpeechSupported, speakEnglish } from '../lib/speech';

interface SpeakButtonProps {
  text: string;
  rate?: number;
  label?: string;
  title?: string;
  compact?: boolean;
  className?: string;
}

export function SpeakButton({
  text,
  rate = 0.95,
  label,
  title,
  compact = false,
  className = '',
}: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  if (!isSpeechSupported()) return null;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    speakEnglish(text, {
      rate,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title={title ?? (rate < 0.85 ? 'Escuchar pronunciación lenta' : 'Escuchar pronunciación en inglés')}
      aria-label={title ?? label ?? 'Escuchar pronunciación en inglés'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-md border border-[#DFD9CE] dark:border-[#2B2926] bg-[#FAF8F5] dark:bg-[#1E1C1A] text-[#0369A1] dark:text-sky-300 hover:border-[#0369A1]/60 hover:bg-[#0369A1]/8 transition-colors cursor-pointer shrink-0 ${
        compact ? 'px-1.5 py-1 text-[11px] font-mono font-semibold' : 'px-2.5 py-1 text-xs font-semibold'
      } ${className}`}
    >
      <Volume2 className={`w-3.5 h-3.5 ${speaking ? 'animate-pulse' : ''}`} />
      {label && <span>{label}</span>}
    </button>
  );
}
