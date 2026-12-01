import { formatPolynomial, parsePolynomial } from '../utils/polynomial';

export type ExerciseCategory = 'multiply' | 'square' | 'simplify';
export type DifficultyLevel = 'basic' | 'intermediate' | 'advanced';

export interface Exercise {
  id: string;
  category: ExerciseCategory;
  difficulty: DifficultyLevel;
  formulaUsed: string;
  promptTitle: string;
  expression: string;
  expectedExpr: string;
  hint: string;
  steps: string[];
  variables: string[];
}

export const CATEGORY_LABELS: Record<ExerciseCategory, string> = {
  multiply: 'Олон гишүүнт үржүүлэх',
  square: 'Квадрат зэрэг дэвшүүлэх',
  simplify: 'Илэрхийлэл хялбарчлах',
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  basic: 'Үндсэн',
  intermediate: 'Дунд',
  advanced: 'Ахисан',
};

export const CURATED_EXERCISES: Exercise[] = [
  // --- MULTIPLY ---
  {
    id: 'mul-1',
    category: 'multiply',
    difficulty: 'basic',
    formulaUsed: '(a − b)(a + b) = a² − b²',
    promptTitle: 'Олон гишүүнтүүдийг үржүүл',
    expression: '(x - 4)(x + 4)',
    expectedExpr: 'x^2 - 16',
    hint: 'Квадратуудын ялгаврын томьёог хэрэглээрэй: (a − b)(a + b) = a² − b².',
    steps: [
      '(x − 4)(x + 4) илэрхийлэлд a = x, b = 4 гэж авна.',
      'Томьёо ёсоор: x² − 4²',
      'Тооцоолбол: x² − 16',
    ],
    variables: ['x'],
  },
  {
    id: 'mul-2',
    category: 'multiply',
    difficulty: 'basic',
    formulaUsed: '(a + b)(a + b) = a² + 2ab + b²',
    promptTitle: 'Олон гишүүнтүүдийг үржүүл',
    expression: '(a + 3)(a + 3)',
    expectedExpr: 'a^2 + 6a + 9',
    hint: 'Хоёр ижил олон гишүүнтийн үржвэр нь нийлбэрийн квадрат (a + 3)² болно.',
    steps: [
      '(a + 3)(a + 3) = (a + 3)²',
      'Нийлбэрийн квадратын томьёогоор: a² + 2·a·3 + 3²',
      'Хялбарчилбал: a² + 6a + 9',
    ],
    variables: ['a'],
  },
  {
    id: 'mul-3',
    category: 'multiply',
    difficulty: 'intermediate',
    formulaUsed: '(a − b)(a + b) = a² − b²',
    promptTitle: 'Олон гишүүнтүүдийг үржүүл',
    expression: '(3a - 2b)(3a + 2b)',
    expectedExpr: '9a^2 - 4b^2',
    hint: 'Энд a-ийн оронд 3a, b-ийн оронд 2b байна. Коэффициентуудыг квадрат дэвшүүлэхээ бүү мартаарай.',
    steps: [
      'Квадратуудын ялгаврын томьёо: (3a)² − (2b)²',
      '(3a)² = 9a², (2b)² = 4b²',
      'Үр дүн: 9a² − 4b²',
    ],
    variables: ['a', 'b'],
  },
  {
    id: 'mul-4',
    category: 'multiply',
    difficulty: 'intermediate',
    formulaUsed: '(a − b)(a − b) = a² − 2ab + b²',
    promptTitle: 'Олон гишүүнтүүдийг үржүүл',
    expression: '(2x - 5)(2x - 5)',
    expectedExpr: '4x^2 - 20x + 25',
    hint: '(2x − 5)(2x − 5) = (2x − 5)². Ялгаврын квадратын томьёог хэрэглэнэ үү.',
    steps: [
      '(2x − 5)² = (2x)² − 2·(2x)·5 + 5²',
      '= 4x² − 20x + 25',
    ],
    variables: ['x'],
  },
  {
    id: 'mul-5',
    category: 'multiply',
    difficulty: 'advanced',
    formulaUsed: '(a − b)(a + b) = a² − b²',
    promptTitle: 'Олон гишүүнтүүдийг үржүүл',
    expression: '(5m + 4n)(4n - 5m)',
    expectedExpr: '16n^2 - 25m^2',
    hint: 'Эхний хаалтыг (4n + 5m) гэж байрыг нь солиод харвал (4n + 5m)(4n − 5m) хэлбэртэй болно.',
    steps: [
      'Нэмэгдэхүүний байр сольвол: (4n + 5m)(4n − 5m)',
      'Квадратуудын ялгаврын томьёогоор: (4n)² − (5m)²',
      '= 16n² − 25m²',
    ],
    variables: ['m', 'n'],
  },

  // --- SQUARE ---
  {
    id: 'sq-1',
    category: 'square',
    difficulty: 'basic',
    formulaUsed: '(a + b)² = a² + 2ab + b²',
    promptTitle: 'Квадрат зэрэг дэвшүүл',
    expression: '(x + 5)²',
    expectedExpr: 'x^2 + 10x + 25',
    hint: 'Нийлбэрийн квадрат: эхний гишүүний квадрат + 2·(эхний)·(хоёр дахь) + хоёр дахь гишүүний квадрат.',
    steps: [
      '(x + 5)² = x² + 2·x·5 + 5²',
      '= x² + 10x + 25',
    ],
    variables: ['x'],
  },
  {
    id: 'sq-2',
    category: 'square',
    difficulty: 'basic',
    formulaUsed: '(a − b)² = a² − 2ab + b²',
    promptTitle: 'Квадрат зэрэг дэвшүүл',
    expression: '(y - 6)²',
    expectedExpr: 'y^2 - 12y + 36',
    hint: 'Ялгаврын квадрат тул дунд гишүүн хасах (−2·y·6) тэмдэгтэй, сүүлийн гишүүн нэмэх (+6²) байна.',
    steps: [
      '(y − 6)² = y² − 2·y·6 + 6²',
      '= y² − 12y + 36',
    ],
    variables: ['y'],
  },
  {
    id: 'sq-3',
    category: 'square',
    difficulty: 'intermediate',
    formulaUsed: '(a + b)² = a² + 2ab + b²',
    promptTitle: 'Квадрат зэрэг дэвшүүл',
    expression: '(2a + 3b)²',
    expectedExpr: '4a^2 + 12ab + 9b^2',
    hint: '(2a)² болон (3b)² дээр тоон коэффициентыг заавал квадрат дэвшүүлээрэй.',
    steps: [
      '(2a + 3b)² = (2a)² + 2·(2a)·(3b) + (3b)²',
      '= 4a² + 12ab + 9b²',
    ],
    variables: ['a', 'b'],
  },
  {
    id: 'sq-4',
    category: 'square',
    difficulty: 'intermediate',
    formulaUsed: '(a − b)² = a² − 2ab + b²',
    promptTitle: 'Квадрат зэрэг дэвшүүл',
    expression: '(4x - 3)²',
    expectedExpr: '16x^2 - 24x + 9',
    hint: 'Дунд гишүүнийг бодохдоо 2 · 4x · 3 = 24x гэдгийг шалгаарай.',
    steps: [
      '(4x − 3)² = (4x)² − 2·(4x)·3 + 3²',
      '= 16x² − 24x + 9',
    ],
    variables: ['x'],
  },
  {
    id: 'sq-5',
    category: 'square',
    difficulty: 'advanced',
    formulaUsed: '(a − b)² = a² − 2ab + b²',
    promptTitle: 'Квадрат зэрэг дэвшүүл',
    expression: '(3m - 5n)²',
    expectedExpr: '9m^2 - 30mn + 25n^2',
    hint: 'Хоёр хувьсагчтай ялгаврын квадрат: (3m)² − 2·3m·5n + (5n)².',
    steps: [
      '(3m − 5n)² = (3m)² − 2·(3m)·(5n) + (5n)²',
      '= 9m² − 30mn + 25n²',
    ],
    variables: ['m', 'n'],
  },

  // --- SIMPLIFY ---
  {
    id: 'sim-1',
    category: 'simplify',
    difficulty: 'basic',
    formulaUsed: '(a + b)² = a² + 2ab + b²',
    promptTitle: 'Илэрхийллийг хялбарчил',
    expression: '(x + 3)² - x²',
    expectedExpr: '6x + 9',
    hint: 'Эхлээд (x + 3)²-ийг задалж, дараа нь −x²-тай төсөөтэй гишүүдийг эмхэтгээрэй.',
    steps: [
      '(x + 3)² = x² + 6x + 9',
      'x² + 6x + 9 − x²',
      'x² ба −x² устаж: 6x + 9 үлдэнэ.',
    ],
    variables: ['x'],
  },
  {
    id: 'sim-2',
    category: 'simplify',
    difficulty: 'basic',
    formulaUsed: '(a − b)(a + b) = a² − b²',
    promptTitle: 'Илэрхийллийг хялбарчил',
    expression: '(a - 5)(a + 5) + 25',
    expectedExpr: 'a^2',
    hint: '(a − 5)(a + 5) үржвэрийг квадратуудын ялгаврын томьёогоор задлаарай.',
    steps: [
      '(a − 5)(a + 5) = a² − 25',
      'a² − 25 + 25 = a²',
    ],
    variables: ['a'],
  },
  {
    id: 'sim-3',
    category: 'simplify',
    difficulty: 'intermediate',
    formulaUsed: '(a ± b)² = a² ± 2ab + b²',
    promptTitle: 'Илэрхийллийг хялбарчил',
    expression: '(x + 2)² - (x - 2)²',
    expectedExpr: '8x',
    hint: 'Хоёр дахь квадратын өмнө хасах тэмдэг байгаа тул хаалтыг задлахдаа бүх тэмдгийг эсрэгээр солино.',
    steps: [
      '(x + 2)² = x² + 4x + 4',
      '(x − 2)² = x² − 4x + 4',
      '(x² + 4x + 4) − (x² − 4x + 4) = x² + 4x + 4 − x² + 4x − 4 = 8x',
    ],
    variables: ['x'],
  },
  {
    id: 'sim-4',
    category: 'simplify',
    difficulty: 'intermediate',
    formulaUsed: '(a − b)² ба (a − b)(a + b)',
    promptTitle: 'Илэрхийллийг хялбарчил',
    expression: '(2a - 1)² - (2a - 1)(2a + 1)',
    expectedExpr: '-4a + 2',
    hint: 'Эхнийхийг ялгаврын квадратаар, хоёр дахийг квадратуудын ялгавраар задлаад хасаарай.',
    steps: [
      '(2a − 1)² = 4a² − 4a + 1',
      '(2a − 1)(2a + 1) = 4a² − 1',
      '(4a² − 4a + 1) − (4a² − 1) = 4a² − 4a + 1 − 4a² + 1 = −4a + 2',
    ],
    variables: ['a'],
  },
  {
    id: 'sim-5',
    category: 'simplify',
    difficulty: 'advanced',
    formulaUsed: '(a + b)² ба (a − b)²',
    promptTitle: 'Илэрхийллийг хялбарчил',
    expression: '(3x + 2y)² + (3x - 2y)²',
    expectedExpr: '18x^2 + 8y^2',
    hint: 'Хоёр томьёоны дунд гишүүд болох +12xy ба −12xy нь харилцан устгагдана.',
    steps: [
      '(3x + 2y)² = 9x² + 12xy + 4y²',
      '(3x − 2y)² = 9x² − 12xy + 4y²',
      'Нэмбэл: (9x² + 9x²) + (12xy − 12xy) + (4y² + 4y²) = 18x² + 8y²',
    ],
    variables: ['x', 'y'],
  },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateExercise(
  category: ExerciseCategory,
  difficulty: DifficultyLevel
): Exercise {
  const varsPool = ['x', 'a', 'y', 'm'];
  const v1 = varsPool[randInt(0, varsPool.length - 1)];
  const v2 = v1 === 'x' ? 'y' : v1 === 'a' ? 'b' : v1 === 'm' ? 'n' : 'x';

  const id = `gen-${category}-${Date.now()}-${randInt(100, 999)}`;

  if (category === 'multiply') {
    if (difficulty === 'basic') {
      const k = randInt(2, 9);
      const expr = `(${v1} - ${k})(${v1} + ${k})`;
      const expectedPoly = parsePolynomial(expr)!;
      return {
        id,
        category,
        difficulty,
        formulaUsed: '(a − b)(a + b) = a² − b²',
        promptTitle: 'Олон гишүүнтүүдийг үржүүл',
        expression: expr,
        expectedExpr: formatPolynomial(expectedPoly),
        hint: `Квадратуудын ялгаврын томьёогоор ${v1}² − ${k}² гэж бичнэ.`,
        steps: [
          `(${v1} − ${k})(${v1} + ${k}) = ${v1}² − ${k}²`,
          `= ${formatPolynomial(expectedPoly)}`,
        ],
        variables: [v1],
      };
    }

    const c1 = randInt(2, 5);
    const c2 = randInt(2, 7);
    const useTwoVars = difficulty === 'advanced';
    const bTerm = useTwoVars ? `${c2}${v2}` : `${c2}`;
    const mode = randInt(0, 2);

    if (mode === 0) {
      const expr = `(${c1}${v1} - ${bTerm})(${c1}${v1} + ${bTerm})`;
      const expectedPoly = parsePolynomial(expr)!;
      return {
        id,
        category,
        difficulty,
        formulaUsed: '(a − b)(a + b) = a² − b²',
        promptTitle: 'Олон гишүүнтүүдийг үржүүл',
        expression: expr,
        expectedExpr: formatPolynomial(expectedPoly),
        hint: `(${c1}${v1})² − (${bTerm})² томьёог хэрэглээрэй.`,
        steps: [
          `${expr} = (${c1}${v1})² − (${bTerm})²`,
          `= ${formatPolynomial(expectedPoly)}`,
        ],
        variables: useTwoVars ? [v1, v2] : [v1],
      };
    } else {
      const sign = mode === 1 ? '+' : '-';
      const expr = `(${c1}${v1} ${sign} ${bTerm})(${c1}${v1} ${sign} ${bTerm})`;
      const expectedPoly = parsePolynomial(expr)!;
      return {
        id,
        category,
        difficulty,
        formulaUsed: sign === '+' ? '(a + b)² = a² + 2ab + b²' : '(a − b)² = a² − 2ab + b²',
        promptTitle: 'Олон гишүүнтүүдийг үржүүл',
        expression: expr,
        expectedExpr: formatPolynomial(expectedPoly),
        hint: `Ижил олон гишүүнтийн үржвэр тул (${c1}${v1} ${sign} ${bTerm})² квадратын томьёо хэрэглэнэ.`,
        steps: [
          `${expr} = (${c1}${v1} ${sign} ${bTerm})²`,
          `= (${c1}${v1})² ${sign} 2·${c1}${v1}·${bTerm} + (${bTerm})²`,
          `= ${formatPolynomial(expectedPoly)}`,
        ],
        variables: useTwoVars ? [v1, v2] : [v1],
      };
    }
  }

  if (category === 'square') {
    const sign = randInt(0, 1) === 0 ? '+' : '-';
    const c1 = difficulty === 'basic' ? 1 : randInt(2, 5);
    const c2 = randInt(2, 8);
    const useTwoVars = difficulty === 'advanced';
    const aTerm = c1 === 1 ? v1 : `${c1}${v1}`;
    const bTerm = useTwoVars ? `${c2}${v2}` : `${c2}`;
    const expr = `(${aTerm} ${sign} ${bTerm})²`;
    const expectedPoly = parsePolynomial(expr)!;

    return {
      id,
      category,
      difficulty,
      formulaUsed: sign === '+' ? '(a + b)² = a² + 2ab + b²' : '(a − b)² = a² − 2ab + b²',
      promptTitle: 'Квадрат зэрэг дэвшүүл',
      expression: expr,
      expectedExpr: formatPolynomial(expectedPoly),
      hint: `Эхний гишүүн (${aTerm})², дунд гишүүн ${sign}2·(${aTerm})·(${bTerm}), сүүлийн гишүүн +(${bTerm})².`,
      steps: [
        `${expr} = (${aTerm})² ${sign} 2·(${aTerm})·(${bTerm}) + (${bTerm})²`,
        `= ${formatPolynomial(expectedPoly)}`,
      ],
      variables: useTwoVars ? [v1, v2] : [v1],
    };
  }

  // simplify
  if (difficulty === 'basic') {
    const k = randInt(2, 8);
    const sign = randInt(0, 1) === 0 ? '+' : '-';
    const expr = `(${v1} ${sign} ${k})² - ${v1}²`;
    const expectedPoly = parsePolynomial(expr)!;
    return {
      id,
      category,
      difficulty,
      formulaUsed: sign === '+' ? '(a + b)² = a² + 2ab + b²' : '(a − b)² = a² − 2ab + b²',
      promptTitle: 'Илэрхийллийг хялбарчил',
      expression: expr,
      expectedExpr: formatPolynomial(expectedPoly),
      hint: `Эхлээд (${v1} ${sign} ${k})²-ийг задалж, дараа нь ${v1}²-ийг хасаарай.`,
      steps: [
        `(${v1} ${sign} ${k})² = ${v1}² ${sign} ${2 * k}${v1} + ${k * k}`,
        `${v1}² ${sign} ${2 * k}${v1} + ${k * k} − ${v1}² = ${formatPolynomial(expectedPoly)}`,
      ],
      variables: [v1],
    };
  }

  if (difficulty === 'intermediate') {
    const c = randInt(2, 4);
    const k = randInt(1, 5);
    const expr = `(${c}${v1} + ${k})² - (${c}${v1} - ${k})²`;
    const expectedPoly = parsePolynomial(expr)!;
    return {
      id,
      category,
      difficulty,
      formulaUsed: '(a + b)² − (a − b)² = 4ab',
      promptTitle: 'Илэрхийллийг хялбарчил',
      expression: expr,
      expectedExpr: formatPolynomial(expectedPoly),
      hint: 'Хоёр квадратыг тус тусад нь задалж, хаалтны урд байгаа хасах тэмдгийг анхааралтай задлаарай.',
      steps: [
        `(${c}${v1} + ${k})² = ${c * c}${v1}² + ${2 * c * k}${v1} + ${k * k}`,
        `(${c}${v1} − ${k})² = ${c * c}${v1}² − ${2 * c * k}${v1} + ${k * k}`,
        `Ялгавар нь: ${formatPolynomial(expectedPoly)}`,
      ],
      variables: [v1],
    };
  }

  // advanced simplify
  const c1 = randInt(2, 4);
  const c2 = randInt(2, 5);
  const expr = `(${c1}${v1} + ${c2}${v2})² - (${c1}${v1} - ${c2}${v2})(${c1}${v1} + ${c2}${v2})`;
  const expectedPoly = parsePolynomial(expr)!;
  return {
    id,
    category,
    difficulty,
    formulaUsed: '(a + b)² болон (a − b)(a + b)',
    promptTitle: 'Илэрхийллийг хялбарчил',
    expression: expr,
    expectedExpr: formatPolynomial(expectedPoly),
    hint: 'Эхний хаалтыг нийлбэрийн квадратаар, хоёр дахь үржвэрийг квадратуудын ялгавраар задлаад хасаарай.',
    steps: [
      `(${c1}${v1} + ${c2}${v2})² = ${c1 * c1}${v1}² + ${2 * c1 * c2}${v1}${v2} + ${c2 * c2}${v2}²`,
      `(${c1}${v1} − ${c2}${v2})(${c1}${v1} + ${c2}${v2}) = ${c1 * c1}${v1}² − ${c2 * c2}${v2}²`,
      `Хасаж хялбарчилбал: ${formatPolynomial(expectedPoly)}`,
    ],
    variables: [v1, v2],
  };
}
