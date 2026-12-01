import React, { useState } from 'react';
import { formatPolynomial, parsePolynomial } from '../utils/polynomial';

interface Preset {
  label: string;
  c1: number;
  d1: number;
  c2: number;
  d2: number;
  variable: string;
}

const PRESETS: Preset[] = [
  { label: '(2x + 3)²', c1: 2, d1: 3, c2: 2, d2: 3, variable: 'x' },
  { label: '(3a − 4)²', c1: 3, d1: -4, c2: 3, d2: -4, variable: 'a' },
  { label: '(5x − 2)(5x + 2)', c1: 5, d1: -2, c2: 5, d2: 2, variable: 'x' },
  { label: '(2y + 5)(3y − 1)', c1: 2, d1: 5, c2: 3, d2: -1, variable: 'y' },
];

function fmtLinearTerm(coeff: number, variable: string, isFirst = false): string {
  if (coeff === 0) return isFirst ? '0' : '';
  const abs = Math.abs(coeff);
  const body = `${abs === 1 && variable ? '' : abs}${variable}`;
  if (isFirst) return coeff < 0 ? `−${body}` : body;
  return coeff < 0 ? `− ${body}` : `+ ${body}`;
}

function fmtSignedTerm(coeff: number, suffix: string, isFirst = false): string {
  if (coeff === 0) return isFirst ? '0' : '';
  const abs = Math.abs(coeff);
  const body = suffix ? `${abs === 1 ? '' : abs}${suffix}` : `${abs}`;
  if (isFirst) return coeff < 0 ? `−${body}` : body;
  return coeff < 0 ? ` − ${body}` : ` + ${body}`;
}

export const MultiplierSandbox: React.FC = () => {
  const [c1, setC1] = useState<number>(2);
  const [d1, setD1] = useState<number>(3);
  const [c2, setC2] = useState<number>(2);
  const [d2, setD2] = useState<number>(3);
  const [variable, setVariable] = useState<string>('x');

  const firstBinomial = `(${fmtLinearTerm(c1, variable, true)} ${d1 < 0 ? `− ${Math.abs(d1)}` : `+ ${d1}`})`;
  const secondBinomial = `(${fmtLinearTerm(c2, variable, true)} ${d2 < 0 ? `− ${Math.abs(d2)}` : `+ ${d2}`})`;

  // 4 partial products
  const pAA = c1 * c2; // x^2 coeff
  const pAB = c1 * d2; // x coeff
  const pBA = d1 * c2; // x coeff
  const pBB = d1 * d2; // constant

  const exprRaw = `(${c1}*${variable} + (${d1}))*(${c2}*${variable} + (${d2}))`;
  const resultPoly = parsePolynomial(exprRaw);
  const formattedResult = resultPoly ? formatPolynomial(resultPoly) : '0';

  // Identify special formula
  let detectedFormula: { title: string; rule: string; detail: string } | null = null;
  if (c1 === c2 && d1 === d2 && c1 !== 0 && d1 !== 0) {
    if (d1 > 0) {
      detectedFormula = {
        title: 'Нийлбэрийн квадрат илэрлээ',
        rule: '(A + B)² = A² + 2AB + B²',
        detail: `Энд A = ${fmtLinearTerm(c1, variable, true)}, B = ${d1} тул дунд гишүүн 2·A·B = ${2 * c1 * d1}${variable}.`,
      };
    } else {
      detectedFormula = {
        title: 'Ялгаврын квадрат илэрлээ',
        rule: '(A − B)² = A² − 2AB + B²',
        detail: `Энд A = ${fmtLinearTerm(c1, variable, true)}, B = ${Math.abs(d1)} тул дунд гишүүн −2·A·B = ${2 * c1 * d1}${variable}.`,
      };
    }
  } else if (c1 === c2 && d1 === -d2 && c1 !== 0 && d1 !== 0) {
    detectedFormula = {
      title: 'Квадратуудын ялгавар илэрлээ',
      rule: '(A − B)(A + B) = A² − B²',
      detail: `Дунд гишүүд (${pAB}${variable} ба ${pBA >= 0 ? `+${pBA}` : pBA}${variable}) харилцан устгагдаж, A² − B² үлдэнэ.`,
    };
  }

  return (
    <section id="multiplier" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            02. Олон гишүүнтийн үржүүлгийн лаборатори · 2×2 Хүснэгтэн задаргаа
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Гишүүн бүрээр үржүүлж томьёог шалгах
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setC1(p.c1);
                setD1(p.d1);
                setC2(p.c2);
                setD2(p.d2);
                setVariable(p.variable);
              }}
              className="math-expr rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-sky-300 hover:bg-sky-50/60 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* Left: Controls & Coefficients (5 cols) */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="text-sm font-semibold text-slate-900">Олон гишүүнтүүдийг тохируулах</span>
              <div className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-0.5">
                {['x', 'a', 'y', 'm'].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariable(v)}
                    className={`math-expr px-2.5 py-1 text-xs font-semibold rounded transition-colors ${
                      variable === v
                        ? 'bg-white text-sky-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* First binomial sliders */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-700">
                Эхний олон гишүүнт: <span className="math-expr text-sky-700">{firstBinomial}</span>
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <label htmlFor="c1-range">{variable}-ийн өмнөх тоо</label>
                    <span className="math-expr font-semibold text-slate-900 tabular-nums">{c1}</span>
                  </div>
                  <input
                    id="c1-range"
                    type="range"
                    min={1}
                    max={6}
                    value={c1}
                    onChange={(e) => setC1(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <label htmlFor="d1-range">Сул гишүүн</label>
                    <span className="math-expr font-semibold text-slate-900 tabular-nums">{d1}</span>
                  </div>
                  <input
                    id="d1-range"
                    type="range"
                    min={-8}
                    max={8}
                    value={d1}
                    onChange={(e) => setD1(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Second binomial sliders */}
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <p className="text-xs font-semibold text-slate-700">
                Хоёр дахь олон гишүүнт: <span className="math-expr text-emerald-700">{secondBinomial}</span>
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <label htmlFor="c2-range">{variable}-ийн өмнөх тоо</label>
                    <span className="math-expr font-semibold text-slate-900 tabular-nums">{c2}</span>
                  </div>
                  <input
                    id="c2-range"
                    type="range"
                    min={1}
                    max={6}
                    value={c2}
                    onChange={(e) => setC2(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <label htmlFor="d2-range">Сул гишүүн</label>
                    <span className="math-expr font-semibold text-slate-900 tabular-nums">{d2}</span>
                  </div>
                  <input
                    id="d2-range"
                    type="range"
                    min={-8}
                    max={8}
                    value={d2}
                    onChange={(e) => setD2(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Identity Match Status */}
          <div className="border-t border-slate-100 pt-4">
            {detectedFormula ? (
              <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3.5">
                <p className="text-xs font-semibold text-sky-900">{detectedFormula.title}</p>
                <p className="math-expr mt-1 text-sm font-bold text-sky-700">{detectedFormula.rule}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{detectedFormula.detail}</p>
              </div>
            ) : (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-xs font-semibold text-slate-800">Ерөнхий олон гишүүнтийн үржвэр</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Тусгай томьёотой шууд таараагүй тул баруун талын 2×2 хүснэгтийн дагуу гишүүн бүрээр үржүүлж эмхэтгэнэ.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right: 2x2 Multiplication Matrix + Expansion (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <span className="text-sm font-semibold text-slate-900">2×2 Үржүүлгийн хүснэгт</span>
              <span className="math-expr text-sm font-semibold text-slate-700">
                {firstBinomial} · {secondBinomial}
              </span>
            </div>

            {/* Matrix */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-center math-expr tabular-nums">
                <thead>
                  <tr>
                    <th className="w-24 p-2.5 text-xs font-medium text-slate-400">×</th>
                    <th className="border border-slate-200 bg-emerald-50/60 p-3 text-sm font-semibold text-emerald-900">
                      {fmtLinearTerm(c2, variable, true)}
                    </th>
                    <th className="border border-slate-200 bg-emerald-50/60 p-3 text-sm font-semibold text-emerald-900">
                      {d2 >= 0 ? `+ ${d2}` : `− ${Math.abs(d2)}`}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th className="border border-slate-200 bg-sky-50/60 p-3 text-sm font-semibold text-sky-900">
                      {fmtLinearTerm(c1, variable, true)}
                    </th>
                    <td className="border border-slate-200 bg-sky-50/30 p-4 text-base font-bold text-slate-900">
                      {fmtSignedTerm(pAA, `${variable}²`, true)}
                    </td>
                    <td className="border border-slate-200 bg-amber-50/40 p-4 text-base font-semibold text-amber-900">
                      {fmtSignedTerm(pAB, variable, true)}
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-slate-200 bg-sky-50/60 p-3 text-sm font-semibold text-sky-900">
                      {d1 >= 0 ? `+ ${d1}` : `− ${Math.abs(d1)}`}
                    </th>
                    <td className="border border-slate-200 bg-amber-50/40 p-4 text-base font-semibold text-amber-900">
                      {fmtSignedTerm(pBA, variable, true)}
                    </td>
                    <td className="border border-slate-200 bg-slate-50 p-4 text-base font-bold text-slate-900">
                      {pBB >= 0 ? `+ ${pBB}` : `− ${Math.abs(pBB)}`}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Algebraic Readout */}
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-slate-500">Задалсан хэлбэр (4 гишүүний нийлбэр):</span>
              <div className="math-expr text-sm sm:text-base text-slate-700">
                {fmtSignedTerm(pAA, `${variable}²`, true)}
                {pAB !== 0 ? fmtSignedTerm(pAB, variable, false) : ' + 0'}
                {pBA !== 0 ? fmtSignedTerm(pBA, variable, false) : ' + 0'}
                {pBB !== 0 ? (pBB < 0 ? ` − ${Math.abs(pBB)}` : ` + ${pBB}`) : ' + 0'}
              </div>
            </div>
            <div className="border-t border-slate-200/80 pt-3 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">Эмхэтгэсэн эцсийн хариу:</span>
              <span className="math-expr text-xl font-bold text-sky-700">{formattedResult}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
