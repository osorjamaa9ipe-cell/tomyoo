import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, ArrowLeftRight } from 'lucide-react';

export type FormulaId = 'sum-square' | 'diff-square' | 'diff-squares';

interface FormulaSpec {
  id: FormulaId;
  name: string;
  shortFormula: string;
  steps: {
    title: string;
    algebraParts: { text: string; region?: string; tone?: 'blue' | 'amber' | 'emerald' | 'rose' | 'neutral' }[];
    note: string;
  }[];
}

const FORMULAS: Record<FormulaId, FormulaSpec> = {
  'sum-square': {
    id: 'sum-square',
    name: 'Нийлбэрийн квадрат',
    shortFormula: '(a + b)² = a² + 2ab + b²',
    steps: [
      {
        title: '1. Квадратыг үржвэр болгон бичих',
        algebraParts: [
          { text: '(a + b)²', tone: 'neutral' },
          { text: ' = ', tone: 'neutral' },
          { text: '(a + b) · (a + b)', tone: 'blue' },
        ],
        note: 'Аливаа илэрхийллийн квадрат гэдэг нь тухайн илэрхийллийг өөрөөр нь үржүүлсэнтэй тэнцүү. Геометрийн хувьд тал нь (a + b) байх квадратын талбай юм.',
      },
      {
        title: '2. Олон гишүүнтийг гишүүн бүрээр үржүүлэх',
        algebraParts: [
          { text: '= ', tone: 'neutral' },
          { text: 'a²', region: 'a2', tone: 'blue' },
          { text: ' + ', tone: 'neutral' },
          { text: 'ab', region: 'ab1', tone: 'amber' },
          { text: ' + ', tone: 'neutral' },
          { text: 'ba', region: 'ab2', tone: 'amber' },
          { text: ' + ', tone: 'neutral' },
          { text: 'b²', region: 'b2', tone: 'emerald' },
        ],
        note: 'Эхний хаалтны гишүүн бүрийг хоёр дахь хаалтны гишүүн бүрээр үржүүлэхэд 4 хэсэг талбай үүснэ. Диаграмм дээрх хэсгүүд дээр дарж харьцуулаарай.',
      },
      {
        title: '3. Төсөөтэй гишүүдийг эмхэтгэх',
        algebraParts: [
          { text: '= ', tone: 'neutral' },
          { text: 'a²', region: 'a2', tone: 'blue' },
          { text: ' + ', tone: 'neutral' },
          { text: '2ab', region: 'ab-both', tone: 'amber' },
          { text: ' + ', tone: 'neutral' },
          { text: 'b²', region: 'b2', tone: 'emerald' },
        ],
        note: 'ab болон ba нь тэнцүү талбайтай ижил тэгш өнцөгтүүд тул ab + ab = 2ab гэж нэгтгэнэ.',
      },
      {
        title: '4. Нийлбэрийн квадратын томьёо',
        algebraParts: [
          { text: '(a + b)² = ', tone: 'neutral' },
          { text: 'a²', region: 'a2', tone: 'blue' },
          { text: ' + ', tone: 'neutral' },
          { text: '2ab', region: 'ab-both', tone: 'amber' },
          { text: ' + ', tone: 'neutral' },
          { text: 'b²', region: 'b2', tone: 'emerald' },
        ],
        note: 'Хоёр илэрхийллийн нийлбэрийн квадрат нь эхний гишүүний квадрат, тэдгээрийн үржвэрийн хоёр дахин, хоёр дахь гишүүний квадратын нийлбэртэй тэнцүү.',
      },
    ],
  },
  'diff-square': {
    id: 'diff-square',
    name: 'Ялгаврын квадрат',
    shortFormula: '(a − b)² = a² − 2ab + b²',
    steps: [
      {
        title: '1. Квадратыг үржвэр болгон бичих',
        algebraParts: [
          { text: '(a − b)²', tone: 'neutral' },
          { text: ' = ', tone: 'neutral' },
          { text: '(a − b) · (a − b)', tone: 'blue' },
        ],
        note: 'Тал нь a байх том квадратаас b урттай хэсгийг хоёр талаас нь хасахад (a − b) талтай цэнхэр квадрат үлдэнэ.',
      },
      {
        title: '2. Олон гишүүнтийг гишүүн бүрээр үржүүлэх',
        algebraParts: [
          { text: '= ', tone: 'neutral' },
          { text: 'a²', region: 'a2', tone: 'blue' },
          { text: ' − ', tone: 'neutral' },
          { text: 'ab', region: 'ab1', tone: 'rose' },
          { text: ' − ', tone: 'neutral' },
          { text: 'ba', region: 'ab2', tone: 'rose' },
          { text: ' + ', tone: 'neutral' },
          { text: 'b²', region: 'b2', tone: 'emerald' },
        ],
        note: '(−b) · (−b) = +b² болохыг геометрийн зурагнаас харвал: a²-аас ab зурвасыг хоёр удаа хасах үед булангийн b² квадрат 2 удаа хасагдсан тул 1 удаа нэмж буцаана.',
      },
      {
        title: '3. Төсөөтэй гишүүдийг эмхэтгэх',
        algebraParts: [
          { text: '= ', tone: 'neutral' },
          { text: 'a²', region: 'a2', tone: 'blue' },
          { text: ' − ', tone: 'neutral' },
          { text: '2ab', region: 'ab-both', tone: 'rose' },
          { text: ' + ', tone: 'neutral' },
          { text: 'b²', region: 'b2', tone: 'emerald' },
        ],
        note: 'Ижил тэмдэгтэй төсөөтэй гишүүдийг нэгтгэвэл −ab − ab = −2ab болно.',
      },
      {
        title: '4. Ялгаврын квадратын томьёо',
        algebraParts: [
          { text: '(a − b)² = ', tone: 'neutral' },
          { text: 'a²', region: 'a2', tone: 'blue' },
          { text: ' − ', tone: 'neutral' },
          { text: '2ab', region: 'ab-both', tone: 'rose' },
          { text: ' + ', tone: 'neutral' },
          { text: 'b²', region: 'b2', tone: 'emerald' },
        ],
        note: 'Хоёр илэрхийллийн ялгаврын квадрат нь эхний гишүүний квадратаас үржвэрийн хоёр дахиныг хасаж, хоёр дахь гишүүний квадратыг нэмсэнтэй тэнцүү.',
      },
    ],
  },
  'diff-squares': {
    id: 'diff-squares',
    name: 'Квадратуудын ялгавар',
    shortFormula: '(a − b)(a + b) = a² − b²',
    steps: [
      {
        title: '1. Тэгш өнцөгтийн талбай байдлаар харах',
        algebraParts: [
          { text: '(a − b)(a + b)', tone: 'blue' },
        ],
        note: 'Өндөр нь (a − b), өргөн нь (a + b) байх тэгш өнцөгтийн талбайг олъё.',
      },
      {
        title: '2. Олон гишүүнтийг гишүүн бүрээр үржүүлэх',
        algebraParts: [
          { text: '= ', tone: 'neutral' },
          { text: 'a²', region: 'a2', tone: 'blue' },
          { text: ' + ', tone: 'neutral' },
          { text: 'ab', region: 'ab-plus', tone: 'emerald' },
          { text: ' − ', tone: 'neutral' },
          { text: 'ba', region: 'ab-minus', tone: 'rose' },
          { text: ' − ', tone: 'neutral' },
          { text: 'b²', region: 'b2', tone: 'rose' },
        ],
        note: 'Тэгш өнцөгтийн баруун талын b × (a − b) зурвасыг салгаж, доод хэсэг рүү шилжүүлбэл a × a квадратаас b² булан дутуу дүрс гарна.',
      },
      {
        title: '3. Эсрэг гишүүдийг устгах',
        algebraParts: [
          { text: '= ', tone: 'neutral' },
          { text: 'a²', region: 'a2', tone: 'blue' },
          { text: ' + ', tone: 'neutral' },
          { text: '0', tone: 'neutral' },
          { text: ' − ', tone: 'neutral' },
          { text: 'b²', region: 'b2', tone: 'rose' },
        ],
        note: '+ab ба −ab нь ижил хэмжээтэй боловч эсрэг тэмдэгтэй тул нийлбэр нь 0 болж устгагдана.',
      },
      {
        title: '4. Квадратуудын ялгаврын томьёо',
        algebraParts: [
          { text: '(a − b)(a + b) = ', tone: 'neutral' },
          { text: 'a²', region: 'a2', tone: 'blue' },
          { text: ' − ', tone: 'neutral' },
          { text: 'b²', region: 'b2', tone: 'rose' },
        ],
        note: 'Хоёр илэрхийллийн ялгавар ба нийлбэрийн үржвэр нь тэдгээрийн квадратуудын ялгавартай тэнцүү.',
      },
    ],
  },
};

const TONE_CLASSES: Record<string, string> = {
  blue: 'text-sky-700 bg-sky-50 border-sky-200',
  amber: 'text-amber-800 bg-amber-50 border-amber-200',
  emerald: 'text-emerald-800 bg-emerald-50 border-emerald-200',
  rose: 'text-rose-700 bg-rose-50 border-rose-200',
  neutral: 'text-slate-800 bg-transparent border-transparent',
};

export const DerivationStage: React.FC = () => {
  const [activeFormula, setActiveFormula] = useState<FormulaId>('sum-square');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [aVal, setAVal] = useState<number>(6);
  const [bVal, setBVal] = useState<number>(3);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [rearrangeShape, setRearrangeShape] = useState<boolean>(false);

  const spec = FORMULAS[activeFormula];
  const currentStep = spec.steps[stepIdx];

  // Ensure b < a for difference formulas cleanly
  useEffect(() => {
    if (activeFormula !== 'sum-square' && bVal >= aVal) {
      setBVal(Math.max(1, aVal - 1));
    }
  }, [activeFormula, aVal, bVal]);

  useEffect(() => {
    if (activeFormula === 'diff-squares' && stepIdx >= 1) {
      setRearrangeShape(true);
    } else if (activeFormula === 'diff-squares' && stepIdx === 0) {
      setRearrangeShape(false);
    }
  }, [activeFormula, stepIdx]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= spec.steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying, spec.steps.length]);

  const handleSelectFormula = (id: FormulaId) => {
    setActiveFormula(id);
    setStepIdx(0);
    setIsPlaying(false);
    setHoveredRegion(null);
  };

  // Geometry Scaling in SVG (viewBox 0 0 460 320)
  const originX = 70;
  const originY = 48;
  const maxDim = 210;

  const isHighlighted = (regionKey: string) => {
    if (!hoveredRegion) return false;
    if (hoveredRegion === 'ab-both' && (regionKey === 'ab1' || regionKey === 'ab2')) return true;
    return hoveredRegion === regionKey;
  };

  // Numeric calculations for verification table
  const lhs =
    activeFormula === 'sum-square'
      ? (aVal + bVal) ** 2
      : activeFormula === 'diff-square'
      ? (aVal - bVal) ** 2
      : (aVal - bVal) * (aVal + bVal);

  const aSq = aVal * aVal;
  const twoAB = 2 * aVal * bVal;
  const bSq = bVal * bVal;

  return (
    <section id="derivation" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            01. Томьёоны гаргалгаа · Алхамчилсан үржүүлэг ба Геометрийн баталгаа
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Хураангуй үржүүлгийн 3 томьёо хэрхэн гардаг вэ?
          </h2>
        </div>

        {/* Formula Switcher */}
        <div
          role="tablist"
          aria-label="Томьёо сонгох"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/80 p-1"
        >
          {(Object.keys(FORMULAS) as FormulaId[]).map((id) => {
            const active = activeFormula === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectFormula(id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {FORMULAS[id].name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* Left Zone (Interactive Stage: 65% -> 8 cols) */}
        <div className="lg:col-span-8 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
          {/* Algebraic Step Display */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <h3 className="text-base font-semibold text-slate-900">{currentStep.title}</h3>
              <span className="math-expr text-xs font-medium text-slate-500">
                Алхам {stepIdx + 1} / {spec.steps.length}
              </span>
            </div>

            <div className="my-5 flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-50 px-4 py-4 border border-slate-200/80">
              {currentStep.algebraParts.map((part, idx) => {
                const interactive = Boolean(part.region);
                const active = part.region && hoveredRegion === part.region;
                const toneStyle = TONE_CLASSES[part.tone || 'neutral'];
                return (
                  <span
                    key={idx}
                    onMouseEnter={() => part.region && setHoveredRegion(part.region)}
                    onMouseLeave={() => setHoveredRegion(null)}
                    onClick={() =>
                      part.region &&
                      setHoveredRegion((prev) => (prev === part.region ? null : part.region!))
                    }
                    className={`math-expr text-lg sm:text-xl font-semibold transition-transform ${
                      interactive
                        ? `cursor-pointer rounded-md border px-2 py-0.5 ${toneStyle} ${
                            active ? 'scale-105 ring-2 ring-sky-500/40' : ''
                          }`
                        : 'px-0.5 text-slate-800'
                    }`}
                  >
                    {part.text}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Geometric Area Model SVG Canvas */}
          <div className="relative flex-1 rounded-lg border border-slate-200 bg-slate-50/70 blueprint-grid p-4 flex flex-col items-center justify-center min-h-[340px]">
            <div className="w-full flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-600">
                Геометрийн талбайн загвар (a = {aVal}, b = {bVal})
              </span>
              {activeFormula === 'diff-squares' && (
                <button
                  type="button"
                  onClick={() => setRearrangeShape((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5 text-sky-600" />
                  {rearrangeShape ? 'Анхны төлөвт буцаах' : 'Зурвасыг шилжүүлж харах'}
                </button>
              )}
            </div>

            {activeFormula === 'sum-square' && (() => {
              const total = aVal + bVal;
              const pxA = (aVal / total) * maxDim;
              const pxB = (bVal / total) * maxDim;
              return (
                <svg
                  viewBox="0 0 420 290"
                  className="w-full max-w-[440px] h-auto select-none"
                  role="img"
                  aria-label="(a + b) квадратын талбайн геометрийн загвар"
                >
                  {/* Top dimension brackets */}
                  <line x1={originX} y1={originY - 12} x2={originX + pxA} y2={originY - 12} stroke="#0284C7" strokeWidth="1.5" />
                  <text x={originX + pxA / 2} y={originY - 18} textAnchor="middle" className="fill-sky-700 text-xs font-mono font-semibold">
                    a = {aVal}
                  </text>
                  <line x1={originX + pxA + 2} y1={originY - 12} x2={originX + pxA + pxB} y2={originY - 12} stroke="#059669" strokeWidth="1.5" />
                  <text x={originX + pxA + pxB / 2} y={originY - 18} textAnchor="middle" className="fill-emerald-700 text-xs font-mono font-semibold">
                    b = {bVal}
                  </text>

                  {/* Left dimension brackets */}
                  <line x1={originX - 12} y1={originY} x2={originX - 12} y2={originY + pxA} stroke="#0284C7" strokeWidth="1.5" />
                  <text x={originX - 20} y={originY + pxA / 2 + 4} textAnchor="end" className="fill-sky-700 text-xs font-mono font-semibold">
                    a = {aVal}
                  </text>
                  <line x1={originX - 12} y1={originY + pxA + 2} x2={originX - 12} y2={originY + pxA + pxB} stroke="#059669" strokeWidth="1.5" />
                  <text x={originX - 20} y={originY + pxA + pxB / 2 + 4} textAnchor="end" className="fill-emerald-700 text-xs font-mono font-semibold">
                    b = {bVal}
                  </text>

                  {/* Region 1: a^2 */}
                  <g
                    onMouseEnter={() => setHoveredRegion('a2')}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className="cursor-pointer transition-opacity"
                  >
                    <rect
                      x={originX}
                      y={originY}
                      width={pxA}
                      height={pxA}
                      fill={isHighlighted('a2') ? '#BAE6FD' : '#E0F2FE'}
                      stroke="#0284C7"
                      strokeWidth={isHighlighted('a2') ? 2.5 : 1.5}
                    />
                    <text x={originX + pxA / 2} y={originY + pxA / 2 - 4} textAnchor="middle" className="fill-sky-900 text-sm font-mono font-bold">
                      a²
                    </text>
                    <text x={originX + pxA / 2} y={originY + pxA / 2 + 14} textAnchor="middle" className="fill-sky-700 text-xs font-mono">
                      {aSq}
                    </text>
                  </g>

                  {/* Region 2: ab (top-right) */}
                  <g
                    onMouseEnter={() => setHoveredRegion('ab1')}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={originX + pxA}
                      y={originY}
                      width={pxB}
                      height={pxA}
                      fill={isHighlighted('ab1') ? '#FDE68A' : '#FEF3C7'}
                      stroke="#D97706"
                      strokeWidth={isHighlighted('ab1') ? 2.5 : 1.5}
                    />
                    <text x={originX + pxA + pxB / 2} y={originY + pxA / 2 - 4} textAnchor="middle" className="fill-amber-900 text-xs font-mono font-bold">
                      ab
                    </text>
                    <text x={originX + pxA + pxB / 2} y={originY + pxA / 2 + 12} textAnchor="middle" className="fill-amber-700 text-[11px] font-mono">
                      {aVal * bVal}
                    </text>
                  </g>

                  {/* Region 3: ba (bottom-left) */}
                  <g
                    onMouseEnter={() => setHoveredRegion('ab2')}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={originX}
                      y={originY + pxA}
                      width={pxA}
                      height={pxB}
                      fill={isHighlighted('ab2') ? '#FDE68A' : '#FEF3C7'}
                      stroke="#D97706"
                      strokeWidth={isHighlighted('ab2') ? 2.5 : 1.5}
                    />
                    <text x={originX + pxA / 2} y={originY + pxA + pxB / 2 + 2} textAnchor="middle" className="fill-amber-900 text-xs font-mono font-bold">
                      ab = {aVal * bVal}
                    </text>
                  </g>

                  {/* Region 4: b^2 */}
                  <g
                    onMouseEnter={() => setHoveredRegion('b2')}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={originX + pxA}
                      y={originY + pxA}
                      width={pxB}
                      height={pxB}
                      fill={isHighlighted('b2') ? '#A7F3D0' : '#D1FAE5'}
                      stroke="#059669"
                      strokeWidth={isHighlighted('b2') ? 2.5 : 1.5}
                    />
                    <text x={originX + pxA + pxB / 2} y={originY + pxA + pxB / 2 + 3} textAnchor="middle" className="fill-emerald-900 text-xs font-mono font-bold">
                      b²={bSq}
                    </text>
                  </g>
                </svg>
              );
            })()}

            {activeFormula === 'diff-square' && (() => {
              const pxA = maxDim;
              const pxB = (bVal / aVal) * maxDim;
              const pxRem = pxA - pxB;
              return (
                <svg
                  viewBox="0 0 420 295"
                  className="w-full max-w-[440px] h-auto select-none"
                  role="img"
                  aria-label="(a - b) квадратын геометрийн загвар"
                >
                  {/* Top full width 'a' */}
                  <line x1={originX} y1={originY - 14} x2={originX + pxA} y2={originY - 14} stroke="#334155" strokeWidth="1.5" />
                  <text x={originX + pxA / 2} y={originY - 20} textAnchor="middle" className="fill-slate-800 text-xs font-mono font-semibold">
                    Бүтэн тал: a = {aVal}
                  </text>

                  {/* Left split (a-b) and b */}
                  <line x1={originX - 12} y1={originY} x2={originX - 12} y2={originY + pxRem} stroke="#0284C7" strokeWidth="1.5" />
                  <text x={originX - 18} y={originY + pxRem / 2 + 4} textAnchor="end" className="fill-sky-700 text-xs font-mono font-semibold">
                    a−b={aVal - bVal}
                  </text>
                  <line x1={originX - 12} y1={originY + pxRem + 2} x2={originX - 12} y2={originY + pxA} stroke="#DC2626" strokeWidth="1.5" />
                  <text x={originX - 18} y={originY + pxRem + pxB / 2 + 4} textAnchor="end" className="fill-rose-700 text-xs font-mono font-semibold">
                    b={bVal}
                  </text>

                  {/* Target (a-b)^2 square */}
                  <rect
                    x={originX}
                    y={originY}
                    width={pxRem}
                    height={pxRem}
                    fill="#E0F2FE"
                    stroke="#0284C7"
                    strokeWidth="2"
                  />
                  <text x={originX + pxRem / 2} y={originY + pxRem / 2 - 4} textAnchor="middle" className="fill-sky-900 text-sm font-mono font-bold">
                    (a − b)²
                  </text>
                  <text x={originX + pxRem / 2} y={originY + pxRem / 2 + 14} textAnchor="middle" className="fill-sky-700 text-xs font-mono">
                    {(aVal - bVal) ** 2}
                  </text>

                  {/* Subtracted right strip */}
                  <g
                    onMouseEnter={() => setHoveredRegion('ab1')}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={originX + pxRem}
                      y={originY}
                      width={pxB}
                      height={pxRem}
                      fill={isHighlighted('ab1') ? '#FECDD3' : '#FFE4E6'}
                      stroke="#E11D48"
                      strokeDasharray="4 3"
                      strokeWidth="1.5"
                    />
                    <text x={originX + pxRem + pxB / 2} y={originY + pxRem / 2 + 4} textAnchor="middle" className="fill-rose-800 text-[11px] font-mono font-semibold">
                      −b(a−b)
                    </text>
                  </g>

                  {/* Subtracted bottom strip */}
                  <g
                    onMouseEnter={() => setHoveredRegion('ab2')}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={originX}
                      y={originY + pxRem}
                      width={pxRem}
                      height={pxB}
                      fill={isHighlighted('ab2') ? '#FECDD3' : '#FFE4E6'}
                      stroke="#E11D48"
                      strokeDasharray="4 3"
                      strokeWidth="1.5"
                    />
                    <text x={originX + pxRem / 2} y={originY + pxRem + pxB / 2 + 4} textAnchor="middle" className="fill-rose-800 text-[11px] font-mono font-semibold">
                      −b(a−b)
                    </text>
                  </g>

                  {/* Overlapping corner +b^2 */}
                  <g
                    onMouseEnter={() => setHoveredRegion('b2')}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={originX + pxRem}
                      y={originY + pxRem}
                      width={pxB}
                      height={pxB}
                      fill={isHighlighted('b2') ? '#A7F3D0' : '#D1FAE5'}
                      stroke="#059669"
                      strokeWidth="2"
                    />
                    <text x={originX + pxRem + pxB / 2} y={originY + pxRem + pxB / 2 + 4} textAnchor="middle" className="fill-emerald-900 text-xs font-mono font-bold">
                      +b²={bSq}
                    </text>
                  </g>

                  {/* Legend caption inside SVG */}
                  <text x={originX + pxA / 2} y={originY + pxA + 22} textAnchor="middle" className="fill-slate-600 text-[11px]">
                    Нийт a²-аас ab зурвасыг 2 удаа хасахад булангийн b² 2 удаа хасагдсан тул +b² нэмнэ
                  </text>
                </svg>
              );
            })()}

            {activeFormula === 'diff-squares' && (() => {
              const pxA = 175;
              const pxB = (bVal / aVal) * pxA;
              const pxRem = pxA - pxB;
              return (
                <svg
                  viewBox="0 0 460 295"
                  className="w-full max-w-[460px] h-auto select-none"
                  role="img"
                  aria-label="(a - b)(a + b) = a² - b² геометрийн шилжилт"
                >
                  {/* Reference outer square a x a outline */}
                  <rect
                    x={originX}
                    y={originY}
                    width={pxA}
                    height={pxA}
                    fill="none"
                    stroke="#94A3B8"
                    strokeDasharray="5 4"
                    strokeWidth="1.2"
                  />

                  {/* Main rectangle a x (a-b) */}
                  <rect
                    x={originX}
                    y={originY}
                    width={pxA}
                    height={pxRem}
                    fill="#E0F2FE"
                    stroke="#0284C7"
                    strokeWidth="2"
                  />
                  <text x={originX + pxA / 2} y={originY + pxRem / 2 + 4} textAnchor="middle" className="fill-sky-900 text-xs font-mono font-bold">
                    a · (a − b) = {aVal * (aVal - bVal)}
                  </text>

                  {/* Top and left labels */}
                  <text x={originX + pxA / 2} y={originY - 10} textAnchor="middle" className="fill-slate-700 text-xs font-mono font-semibold">
                    a = {aVal}
                  </text>
                  <text x={originX - 10} y={originY + pxRem / 2 + 4} textAnchor="end" className="fill-sky-700 text-xs font-mono font-semibold">
                    a−b={aVal - bVal}
                  </text>

                  {/* Movable strip b x (a-b) */}
                  {!rearrangeShape ? (
                    <g className="transition-all duration-500">
                      <rect
                        x={originX + pxA}
                        y={originY}
                        width={pxB}
                        height={pxRem}
                        fill="#D1FAE5"
                        stroke="#059669"
                        strokeWidth="2"
                      />
                      <text x={originX + pxA + pxB / 2} y={originY - 10} textAnchor="middle" className="fill-emerald-700 text-xs font-mono font-semibold">
                        +b={bVal}
                      </text>
                      <text x={originX + pxA + pxB / 2} y={originY + pxRem / 2 + 4} textAnchor="middle" className="fill-emerald-900 text-[11px] font-mono font-bold">
                        b(a−b)
                      </text>
                    </g>
                  ) : (
                    <g className="transition-all duration-500">
                      {/* Moved strip rotated into bottom-left: width (a-b), height b */}
                      <rect
                        x={originX}
                        y={originY + pxRem}
                        width={pxRem}
                        height={pxB}
                        fill="#D1FAE5"
                        stroke="#059669"
                        strokeWidth="2"
                      />
                      <text x={originX + pxRem / 2} y={originY + pxRem + pxB / 2 + 4} textAnchor="middle" className="fill-emerald-900 text-[11px] font-mono font-bold">
                        b(a−b) = {bVal * (aVal - bVal)}
                      </text>

                      {/* Missing b^2 corner */}
                      <rect
                        x={originX + pxRem}
                        y={originY + pxRem}
                        width={pxB}
                        height={pxB}
                        fill="#FFE4E6"
                        stroke="#E11D48"
                        strokeDasharray="4 3"
                        strokeWidth="1.5"
                      />
                      <text x={originX + pxRem + pxB / 2} y={originY + pxRem + pxB / 2 + 4} textAnchor="middle" className="fill-rose-700 text-xs font-mono font-bold">
                        −b²
                      </text>
                    </g>
                  )}

                  <text x={originX + pxA / 2 + 30} y={originY + pxA + 26} textAnchor="middle" className="fill-slate-600 text-[11px]">
                    {rearrangeShape
                      ? `Бүтэн a² квадратаас баруун доод b² буланг хассан талбай: ${aSq} − ${bSq} = ${lhs}`
                      : `Өргөн (a + b) = ${aVal + bVal}, өндөр (a − b) = ${aVal - bVal} тэгш өнцөгтийн талбай = ${lhs}`}
                  </text>
                </svg>
              );
            })()}
          </div>
        </div>

        {/* Right Zone (Control & Concept Deck: 35% -> 4 cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="space-y-5">
            {/* Step Playback Controls */}
            <div>
              <span className="block text-xs font-medium text-slate-500 mb-2">
                Алхам удирдах
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((s) => Math.max(0, s - 1));
                  }}
                  disabled={stepIdx === 0}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Өмнөх
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx >= spec.steps.length - 1) setStepIdx(0);
                    setIsPlaying((p) => !p);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? 'Зогсоох' : 'Тоглуулах'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((s) => Math.min(spec.steps.length - 1, s + 1));
                  }}
                  disabled={stepIdx === spec.steps.length - 1}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  Дараах
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Эхнээс нь"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx(0);
                  }}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 transition-colors shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Conceptual Note */}
            <div className="border-t border-slate-100 pt-4">
              <p className="text-xs font-medium text-slate-500 mb-1.5">Тайлбар</p>
              <p className="text-sm leading-relaxed text-slate-700">{currentStep.note}</p>
            </div>

            {/* Sliders for a and b */}
            <div className="border-t border-slate-100 pt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="slider-a">a утга (эхний урт)</label>
                  <span className="math-expr font-semibold text-sky-700 tabular-nums">{aVal} нэгж</span>
                </div>
                <input
                  id="slider-a"
                  type="range"
                  min={activeFormula === 'sum-square' ? 2 : 3}
                  max={10}
                  step={1}
                  value={aVal}
                  onChange={(e) => setAVal(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="slider-b">b утга (хоёр дахь урт)</label>
                  <span className="math-expr font-semibold text-emerald-700 tabular-nums">{bVal} нэгж</span>
                </div>
                <input
                  id="slider-b"
                  type="range"
                  min={1}
                  max={activeFormula === 'sum-square' ? 8 : Math.max(1, aVal - 1)}
                  step={1}
                  value={bVal}
                  onChange={(e) => setBVal(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Live Numeric Verification */}
          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-medium text-slate-500 mb-2">Тоон шалгалт</p>
            <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3 space-y-1.5 text-xs math-expr tabular-nums">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Зүүн тал:</span>
                <span className="font-semibold text-slate-900">
                  {activeFormula === 'sum-square'
                    ? `(${aVal} + ${bVal})² = ${lhs}`
                    : activeFormula === 'diff-square'
                    ? `(${aVal} − ${bVal})² = ${lhs}`
                    : `(${aVal} − ${bVal})(${aVal} + ${bVal}) = ${lhs}`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Баруун тал:</span>
                <span className="font-semibold text-sky-700">
                  {activeFormula === 'sum-square'
                    ? `${aSq} + ${twoAB} + ${bSq} = ${aSq + twoAB + bSq}`
                    : activeFormula === 'diff-square'
                    ? `${aSq} − ${twoAB} + ${bSq} = ${aSq - twoAB + bSq}`
                    : `${aSq} − ${bSq} = ${aSq - bSq}`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
