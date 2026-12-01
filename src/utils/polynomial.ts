export interface Term {
  coeff: number;
  vars: Record<string, number>;
}

export type Polynomial = Term[];

function canonicalVarKey(vars: Record<string, number>): string {
  return Object.entries(vars)
    .filter(([, exp]) => exp > 0)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([v, exp]) => (exp === 1 ? v : `${v}^${exp}`))
    .join('*');
}

export function normalizePolynomial(terms: Polynomial): Polynomial {
  const map = new Map<string, { coeff: number; vars: Record<string, number> }>();

  for (const term of terms) {
    if (Math.abs(term.coeff) < 1e-9) continue;
    const cleanVars: Record<string, number> = {};
    for (const [v, exp] of Object.entries(term.vars)) {
      if (exp > 0) cleanVars[v] = exp;
    }
    const key = canonicalVarKey(cleanVars);
    const existing = map.get(key);
    if (existing) {
      existing.coeff += term.coeff;
    } else {
      map.set(key, { coeff: term.coeff, vars: cleanVars });
    }
  }

  const result: Polynomial = [];
  for (const entry of map.values()) {
    if (Math.abs(entry.coeff) > 1e-9) {
      result.push({
        coeff: Math.round(entry.coeff * 1e6) / 1e6,
        vars: entry.vars,
      });
    }
  }

  result.sort((a, b) => {
    const degA = Object.values(a.vars).reduce((s, e) => s + e, 0);
    const degB = Object.values(b.vars).reduce((s, e) => s + e, 0);
    if (degB !== degA) return degB - degA;

    const keysA = Object.keys(a.vars).sort();
    const keysB = Object.keys(b.vars).sort();
    const firstA = keysA[0] || '';
    const firstB = keysB[0] || '';
    if (firstA !== firstB) return firstA.localeCompare(firstB);

    const expA = firstA ? a.vars[firstA] : 0;
    const expB = firstB ? b.vars[firstB] : 0;
    if (expB !== expA) return expB - expA;

    return canonicalVarKey(a.vars).localeCompare(canonicalVarKey(b.vars));
  });

  return result;
}

export function addPolynomials(p1: Polynomial, p2: Polynomial): Polynomial {
  return normalizePolynomial([...p1, ...p2]);
}

export function subtractPolynomials(p1: Polynomial, p2: Polynomial): Polynomial {
  return normalizePolynomial([...p1, ...p2.map((t) => ({ coeff: -t.coeff, vars: t.vars }))]);
}

export function multiplyPolynomials(p1: Polynomial, p2: Polynomial): Polynomial {
  const raw: Polynomial = [];
  for (const t1 of p1) {
    for (const t2 of p2) {
      const vars: Record<string, number> = { ...t1.vars };
      for (const [v, exp] of Object.entries(t2.vars)) {
        vars[v] = (vars[v] || 0) + exp;
      }
      raw.push({ coeff: t1.coeff * t2.coeff, vars });
    }
  }
  return normalizePolynomial(raw);
}

export function powerPolynomial(p: Polynomial, exp: number): Polynomial {
  if (exp === 0) return [{ coeff: 1, vars: {} }];
  let res: Polynomial = [{ coeff: 1, vars: {} }];
  for (let i = 0; i < exp; i++) {
    res = multiplyPolynomials(res, p);
  }
  return res;
}

export function arePolynomialsEqual(p1: Polynomial, p2: Polynomial): boolean {
  const diff = subtractPolynomials(p1, p2);
  return diff.length === 0;
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '^0',
  '¹': '^1',
  '²': '^2',
  '³': '^3',
  '⁴': '^4',
  '⁵': '^5',
  '⁶': '^6',
  '⁷': '^7',
  '⁸': '^8',
  '⁹': '^9',
};

function preprocessExpr(raw: string): string {
  let s = raw.trim();
  for (const [sup, rep] of Object.entries(SUPERSCRIPT_MAP)) {
    s = s.split(sup).join(rep);
  }
  // Normalize minus signs (en-dash, em-dash, unicode minus) and multiplication symbols
  s = s.replace(/[−–—]/g, '-');
  s = s.replace(/[·×*]/g, '*');
  s = s.replace(/,/g, '.');
  s = s.replace(/\s+/g, '');
  return s;
}

type Token =
  | { type: 'num'; value: number }
  | { type: 'var'; value: string }
  | { type: 'op'; value: '+' | '-' | '*' | '^' }
  | { type: 'lparen' }
  | { type: 'rparen' };

function tokenize(input: string): Token[] | null {
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if ((ch >= '0' && ch <= '9') || ch === '.') {
      let numStr = '';
      let dotCount = 0;
      while (i < input.length && ((input[i] >= '0' && input[i] <= '9') || input[i] === '.')) {
        if (input[i] === '.') dotCount++;
        if (dotCount > 1) return null;
        numStr += input[i];
        i++;
      }
      const value = Number(numStr);
      if (Number.isNaN(value)) return null;
      tokens.push({ type: 'num', value });
    } else if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
      tokens.push({ type: 'var', value: ch.toLowerCase() });
      i++;
    } else if (ch === '+' || ch === '-' || ch === '*' || ch === '^') {
      tokens.push({ type: 'op', value: ch });
      i++;
    } else if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
    } else if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
    } else {
      return null;
    }
  }

  // Insert implicit multiplication tokens
  const withImplicit: Token[] = [];
  for (let j = 0; j < tokens.length; j++) {
    const curr = tokens[j];
    const prev = withImplicit[withImplicit.length - 1];
    if (prev) {
      const prevIsOperand =
        prev.type === 'num' || prev.type === 'var' || prev.type === 'rparen';
      const currIsOperandStart =
        curr.type === 'var' || curr.type === 'lparen' || (curr.type === 'num' && prev.type === 'rparen');
      if (prevIsOperand && currIsOperandStart) {
        withImplicit.push({ type: 'op', value: '*' });
      }
    }
    withImplicit.push(curr);
  }

  return withImplicit;
}

class Parser {
  private pos = 0;
  constructor(private tokens: Token[]) {}

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private consume(): Token | undefined {
    return this.tokens[this.pos++];
  }

  parseExpression(): Polynomial | null {
    let left = this.parseTerm();
    if (!left) return null;

    while (true) {
      const tok = this.peek();
      if (tok && tok.type === 'op' && (tok.value === '+' || tok.value === '-')) {
        this.consume();
        const right = this.parseTerm();
        if (!right) return null;
        left = tok.value === '+' ? addPolynomials(left, right) : subtractPolynomials(left, right);
      } else {
        break;
      }
    }
    return left;
  }

  private parseTerm(): Polynomial | null {
    let left = this.parseUnary();
    if (!left) return null;

    while (true) {
      const tok = this.peek();
      if (tok && tok.type === 'op' && tok.value === '*') {
        this.consume();
        const right = this.parseUnary();
        if (!right) return null;
        left = multiplyPolynomials(left, right);
      } else {
        break;
      }
    }
    return left;
  }

  private parseUnary(): Polynomial | null {
    const tok = this.peek();
    if (tok && tok.type === 'op' && (tok.value === '+' || tok.value === '-')) {
      this.consume();
      const operand = this.parseUnary();
      if (!operand) return null;
      return tok.value === '-'
        ? operand.map((t) => ({ coeff: -t.coeff, vars: t.vars }))
        : operand;
    }
    return this.parsePower();
  }

  private parsePower(): Polynomial | null {
    const base = this.parsePrimary();
    if (!base) return null;

    const tok = this.peek();
    if (tok && tok.type === 'op' && tok.value === '^') {
      this.consume();
      const expTok = this.consume();
      if (!expTok || expTok.type !== 'num' || !Number.isInteger(expTok.value) || expTok.value < 0 || expTok.value > 8) {
        return null;
      }
      return powerPolynomial(base, expTok.value);
    }
    return base;
  }

  private parsePrimary(): Polynomial | null {
    const tok = this.consume();
    if (!tok) return null;

    if (tok.type === 'num') {
      return tok.value === 0 ? [] : [{ coeff: tok.value, vars: {} }];
    }
    if (tok.type === 'var') {
      return [{ coeff: 1, vars: { [tok.value]: 1 } }];
    }
    if (tok.type === 'lparen') {
      const expr = this.parseExpression();
      if (!expr) return null;
      const close = this.consume();
      if (!close || close.type !== 'rparen') return null;
      return expr;
    }
    return null;
  }

  isDone(): boolean {
    return this.pos === this.tokens.length;
  }
}

export function parsePolynomial(raw: string): Polynomial | null {
  const cleaned = preprocessExpr(raw);
  if (!cleaned) return null;
  const tokens = tokenize(cleaned);
  if (!tokens || tokens.length === 0) return null;
  const parser = new Parser(tokens);
  const res = parser.parseExpression();
  if (!res || !parser.isDone()) return null;
  return normalizePolynomial(res);
}

const TO_SUPERSCRIPT: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

function toSuperscript(n: number): string {
  return String(n)
    .split('')
    .map((d) => TO_SUPERSCRIPT[d] || d)
    .join('');
}

export function formatPolynomial(poly: Polynomial): string {
  const normalized = normalizePolynomial(poly);
  if (normalized.length === 0) return '0';

  return normalized
    .map((term, idx) => {
      const absCoeff = Math.abs(term.coeff);
      const varEntries = Object.entries(term.vars).sort(([a], [b]) => a.localeCompare(b));
      const hasVars = varEntries.length > 0;
      const varStr = varEntries
        .map(([v, exp]) => (exp === 1 ? v : `${v}${toSuperscript(exp)}`))
        .join('');

      let coeffStr = '';
      if (!hasVars || absCoeff !== 1) {
        coeffStr = Number.isInteger(absCoeff) ? String(absCoeff) : String(absCoeff);
      }

      const body = `${coeffStr}${varStr}`;
      if (idx === 0) {
        return term.coeff < 0 ? `-${body}` : body;
      }
      return term.coeff < 0 ? ` - ${body}` : ` + ${body}`;
    })
    .join('');
}

export interface CheckResult {
  status: 'correct' | 'needs_expansion' | 'incorrect' | 'invalid_syntax';
  formattedExpected: string;
  feedback: string;
}

export function checkPolynomialAnswer(
  userInput: string,
  expectedExpr: string,
  hintForMistake?: {
    missingMiddleHint?: string;
    signErrorHint?: string;
    unSquaredCoeffHint?: string;
  }
): CheckResult {
  const expectedPoly = parsePolynomial(expectedExpr);
  if (!expectedPoly) {
    throw new Error(`Invalid expected expression: ${expectedExpr}`);
  }
  const formattedExpected = formatPolynomial(expectedPoly);
  const userPoly = parsePolynomial(userInput);

  if (!userPoly) {
    return {
      status: 'invalid_syntax',
      formattedExpected,
      feedback:
        'Илэрхийллийн бичлэгийг шалгана уу. Зөвхөн тоо, үсэг (a, b, x, y), +, - болон зэрэг (², ^2) ашиглана уу.',
    };
  }

  if (arePolynomialsEqual(userPoly, expectedPoly)) {
    // Check if user left parentheses unexpanded (like repeating the question)
    if (userInput.includes('(') || userInput.includes(')')) {
      return {
        status: 'needs_expansion',
        formattedExpected,
        feedback:
          'Утга нь зөв боловч хаалтыг задлан олон гишүүнтийн стандарт хэлбэрт оруулж бичнэ үү.',
      };
    }
    return {
      status: 'correct',
      formattedExpected,
      feedback: 'Зөв байна! Томьёог оновчтой хэрэглэж чадлаа.',
    };
  }

  // Targeted misconception diagnostics
  // 1. Check if missing middle term (only 2 terms when expected has 3, and degree 2 + const/other square match)
  if (expectedPoly.length === 3 && userPoly.length === 2) {
    const firstMatches =
      userPoly.some((t) => canonicalVarKey(t.vars) === canonicalVarKey(expectedPoly[0].vars) && t.coeff === expectedPoly[0].coeff);
    const lastMatches =
      userPoly.some((t) => canonicalVarKey(t.vars) === canonicalVarKey(expectedPoly[2].vars) && Math.abs(t.coeff) === Math.abs(expectedPoly[2].coeff));
    if (firstMatches && lastMatches) {
      return {
        status: 'incorrect',
        formattedExpected,
        feedback:
          hintForMistake?.missingMiddleHint ||
          'Дунд гишүүн болох 2ab-г орхигдуулсан байна. (a ± b)² = a² ± 2ab + b² томьёог санаарай.',
      };
    }
  }

  // 2. Check for sign flip on middle term or last term
  if (userPoly.length === expectedPoly.length) {
    let diffCount = 0;
    let signFlipOnly = true;
    for (let i = 0; i < expectedPoly.length; i++) {
      const u = userPoly[i];
      const e = expectedPoly[i];
      if (canonicalVarKey(u.vars) !== canonicalVarKey(e.vars)) {
        signFlipOnly = false;
        break;
      }
      if (u.coeff !== e.coeff) {
        diffCount++;
        if (u.coeff !== -e.coeff) signFlipOnly = false;
      }
    }
    if (signFlipOnly && diffCount > 0) {
      return {
        status: 'incorrect',
        formattedExpected,
        feedback:
          hintForMistake?.signErrorHint ||
          'Тэмдэг (+ / −) дээр анхаарна уу! Ялгаврын квадрат (a − b)² = a² − 2ab + b² үед сүүлийн гишүүн +b², дунд гишүүн −2ab байна.',
      };
    }
  }

  // 3. Check if coefficient wasn't squared (e.g. (2x)^2 written as 2x^2 instead of 4x^2)
  if (expectedPoly.length > 0 && userPoly.length > 0) {
    const expLead = expectedPoly[0];
    const usrLead = userPoly[0];
    if (
      canonicalVarKey(expLead.vars) === canonicalVarKey(usrLead.vars) &&
      expLead.coeff > 1 &&
      usrLead.coeff > 1 &&
      usrLead.coeff * usrLead.coeff === expLead.coeff
    ) {
      return {
        status: 'incorrect',
        formattedExpected,
        feedback:
          hintForMistake?.unSquaredCoeffHint ||
          `Коэффициентыг ч бас квадрат зэрэгт дэвшүүлэхээ бүү мартаарай! Жишээ нь (${usrLead.coeff}x)² = ${expLead.coeff}x².`,
      };
    }
  }

  return {
    status: 'incorrect',
    formattedExpected,
    feedback:
      'Хариу таарахгүй байна. Зөвлөмжийг харж эсвэл гишүүн бүрээр үржүүлэх алхмыг дахин шалгаарай.',
  };
}
