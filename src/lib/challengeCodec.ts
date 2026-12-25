import { QUESTION_MAP } from '../data/questions';

export interface ChallengePayload {
  v: 1;
  creator: string;
  title: string;
  qids: string[];
  creatorScore: number;
  creatorTimeSec: number;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

export function encodeChallenge(payload: ChallengePayload): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  return bytesToBase64Url(bytes);
}

export function decodeChallenge(encoded: string): ChallengePayload | null {
  try {
    if (!encoded || encoded.length > 4000) return null;
    const bytes = base64UrlToBytes(encoded);
    const json = new TextDecoder().decode(bytes);
    const parsed: unknown = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object') return null;
    const obj = parsed as Record<string, unknown>;
    if (obj.v !== 1) return null;
    if (typeof obj.creator !== 'string' || typeof obj.title !== 'string') return null;
    if (!Array.isArray(obj.qids)) return null;
    if (typeof obj.creatorScore !== 'number' || typeof obj.creatorTimeSec !== 'number') return null;

    const validQids = obj.qids.filter(
      (id): id is string => typeof id === 'string' && Boolean(QUESTION_MAP[id])
    );
    if (validQids.length === 0) return null;

    return {
      v: 1,
      creator: obj.creator.slice(0, 40) || 'Estudiante',
      title: obj.title.slice(0, 80) || 'Reto SaberPro Open',
      qids: validQids,
      creatorScore: Math.max(0, Math.min(validQids.length, Math.round(obj.creatorScore))),
      creatorTimeSec: Math.max(1, Math.round(obj.creatorTimeSec)),
    };
  } catch {
    return null;
  }
}

export function buildChallengeUrl(encoded: string): string {
  if (typeof window === 'undefined') return `#/reto?c=${encoded}`;
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#/reto?c=${encoded}`;
}
