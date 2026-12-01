import React from 'react';
import { DerivationStage } from './components/DerivationStage';
import { MultiplierSandbox } from './components/MultiplierSandbox';
import { PracticeArena } from './components/PracticeArena';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Алгебрийн Адилтгал
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Үндсэн цэс"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#derivation"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Томьёоны гаргалгаа
            </a>
            <a
              href="#multiplier"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Үржүүлгийн самбар
            </a>
            <a
              href="#practice"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Дасгал ажиллах
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('practice')}
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Дасгал эхлүүлэх
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero & Formula Overview */}
        <section className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>Олон гишүүнтүүдийн үржүүлэг</span>
                <span aria-hidden="true">·</span>
                <span>Геометрийн баталгаа</span>
                <span aria-hidden="true">·</span>
                <span>Интерактив дасгал</span>
              </div>

              <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] text-balance">
                Хураангуй үржүүлгийн томьёог гаргаж, бодлого бодож сурцгаая
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Олон гишүүнтүүдийг гишүүн бүрээр үржүүлэн нийлбэрийн квадрат, ялгаврын квадрат
                болон квадратуудын ялгаврын томьёо хэрхэн үүсэхийг геометрийн талбайгаар харж,
                үржүүлэх, зэрэг дэвшүүлэх, хялбарчлах дасгалуудыг шууд шалган ажиллаарай.
              </p>
            </div>

            {/* 3 Core Formulas Summary Strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <a
                href="#derivation"
                className="group rounded-xl border border-slate-200 bg-slate-50/60 p-5 hover:border-sky-300 hover:bg-white transition-colors"
              >
                <p className="text-xs font-medium text-slate-500">Нийлбэрийн квадрат</p>
                <p className="math-expr mt-2 text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                  (a + b)² = a² + 2ab + b²
                </p>
              </a>

              <a
                href="#derivation"
                className="group rounded-xl border border-slate-200 bg-slate-50/60 p-5 hover:border-sky-300 hover:bg-white transition-colors"
              >
                <p className="text-xs font-medium text-slate-500">Ялгаврын квадрат</p>
                <p className="math-expr mt-2 text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                  (a − b)² = a² − 2ab + b²
                </p>
              </a>

              <a
                href="#derivation"
                className="group rounded-xl border border-slate-200 bg-slate-50/60 p-5 hover:border-sky-300 hover:bg-white transition-colors"
              >
                <p className="text-xs font-medium text-slate-500">Квадратуудын ялгавар</p>
                <p className="math-expr mt-2 text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                  (a − b)(a + b) = a² − b²
                </p>
              </a>
            </div>
          </div>
        </section>

        {/* Main Workspace Sections */}
        <div className="mx-auto max-w-[1200px] px-6 py-12 space-y-16">
          <DerivationStage />
          <div className="border-t border-slate-200" />
          <MultiplierSandbox />
          <div className="border-t border-slate-200" />
          <PracticeArena />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-6 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Алгебрийн Адилтгал · Олон гишүүнтүүдийн үржүүлэг ба хураангуй үржүүлгийн томьёо</span>
          <div className="flex items-center gap-5">
            <a href="#derivation" className="hover:text-slate-800 transition-colors">
              Томьёоны гаргалгаа
            </a>
            <a href="#multiplier" className="hover:text-slate-800 transition-colors">
              Үржүүлгийн самбар
            </a>
            <a href="#practice" className="hover:text-slate-800 transition-colors">
              Дасгал ажиллах
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
