export type CalcResult =
  | { ok: true; value: number; formatted: string }
  | { ok: false; error: string };

type Token =
  | { type: 'num'; value: number }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '^' }
  | { type: 'lparen' }
  | { type: 'rparen' }
  | { type: 'percent' };

const ALLOWED_CHARS = /^[0-9+\-*/^().%\s,]+$/;

function tokenize(expr: string): Token[] {
  const normalized = expr.replace(/,/g, '.');
  const tokens: Token[] = [];
  let i = 0;

  while (i < normalized.length) {
    const ch = normalized[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    if (/[0-9.]/.test(ch)) {
      let start = i;
      let dotCount = 0;
      while (i < normalized.length && /[0-9.]/.test(normalized[i])) {
        if (normalized[i] === '.') dotCount += 1;
        if (dotCount > 1) {
          throw new Error('Número con demasiados puntos decimales.');
        }
        i += 1;
      }
      const rawNum = normalized.slice(start, i);
      if (rawNum === '.') {
        throw new Error('Número inválido.');
      }
      const value = Number(rawNum);
      if (!Number.isFinite(value)) {
        throw new Error('Número fuera de rango.');
      }
      tokens.push({ type: 'num', value });
      continue;
    }

    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
      tokens.push({ type: 'op', value: ch });
      i += 1;
      continue;
    }

    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i += 1;
      continue;
    }

    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i += 1;
      continue;
    }

    if (ch === '%') {
      tokens.push({ type: 'percent' });
      i += 1;
      continue;
    }

    throw new Error(`Símbolo no permitido: "${ch}"`);
  }

  return tokens;
}

class Parser {
  private pos = 0;

  constructor(private readonly tokens: Token[]) {}

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private consume(): Token {
    const tok = this.tokens[this.pos];
    this.pos += 1;
    return tok;
  }

  public parse(): number {
    if (this.tokens.length === 0) {
      throw new Error('Escribe una operación.');
    }
    const result = this.parseExpression();
    if (this.pos < this.tokens.length) {
      throw new Error('Expresión incompleta o con símbolos extra.');
    }
    if (!Number.isFinite(result)) {
      throw new Error('Resultado indefinido o fuera de rango.');
    }
    return result;
  }

  // Expression := Term ( ('+' | '-') Term )*
  private parseExpression(): number {
    let left = this.parseTerm();
    while (true) {
      const tok = this.peek();
      if (tok && tok.type === 'op' && (tok.value === '+' || tok.value === '-')) {
        this.consume();
        const right = this.parseTerm();
        left = tok.value === '+' ? left + right : left - right;
      } else {
        break;
      }
    }
    return left;
  }

  // Term := Unary ( ('*' | '/') Unary )*
  private parseTerm(): number {
    let left = this.parseUnary();
    while (true) {
      const tok = this.peek();
      if (tok && tok.type === 'op' && (tok.value === '*' || tok.value === '/')) {
        this.consume();
        const right = this.parseUnary();
        if (tok.value === '/') {
          if (right === 0) throw new Error('División por cero.');
          left = left / right;
        } else {
          left = left * right;
        }
      } else {
        break;
      }
    }
    return left;
  }

  // Unary := ('+' | '-') Unary | Power
  private parseUnary(): number {
    const tok = this.peek();
    if (tok && tok.type === 'op' && (tok.value === '+' || tok.value === '-')) {
      this.consume();
      const val = this.parseUnary();
      return tok.value === '-' ? -val : val;
    }
    return this.parsePower();
  }

  // Power := Postfix ( '^' Unary )?   (right-associative)
  private parsePower(): number {
    const base = this.parsePostfix();
    const tok = this.peek();
    if (tok && tok.type === 'op' && tok.value === '^') {
      this.consume();
      const exponent = this.parseUnary();
      const val = Math.pow(base, exponent);
      if (!Number.isFinite(val)) {
        throw new Error('Potencia inválida o fuera de rango.');
      }
      return val;
    }
    return base;
  }

  // Postfix := Primary ('%')*
  private parsePostfix(): number {
    let val = this.parsePrimary();
    while (this.peek()?.type === 'percent') {
      this.consume();
      val = val / 100;
    }
    return val;
  }

  // Primary := NUMBER | '(' Expression ')'
  private parsePrimary(): number {
    const tok = this.peek();
    if (!tok) {
      throw new Error('Se esperaba un número o paréntesis.');
    }
    if (tok.type === 'num') {
      this.consume();
      return tok.value;
    }
    if (tok.type === 'lparen') {
      this.consume();
      const val = this.parseExpression();
      const closing = this.peek();
      if (!closing || closing.type !== 'rparen') {
        throw new Error('Falta cerrar un paréntesis.');
      }
      this.consume();
      return val;
    }
    throw new Error('Sintaxis inválida.');
  }
}

function formatNumber(value: number): string {
  const clean = Math.abs(value) < 1e-12 ? 0 : value;
  if (Math.abs(clean - Math.round(clean)) < 1e-9) {
    return String(Math.round(clean));
  }
  return Number(clean.toFixed(4)).toString();
}

export function evaluateSafeExpression(raw: string): CalcResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: 'Escribe una operación.' };
  }
  if (trimmed.length > 200) {
    return { ok: false, error: 'La expresión es demasiado larga.' };
  }
  if (!ALLOWED_CHARS.test(trimmed)) {
    return { ok: false, error: 'Solo se permiten números y operadores + - * / ^ ( ) %.' };
  }

  try {
    const tokens = tokenize(trimmed);
    const value = new Parser(tokens).parse();
    return { ok: true, value, formatted: formatNumber(value) };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Expresión inválida.',
    };
  }
}
