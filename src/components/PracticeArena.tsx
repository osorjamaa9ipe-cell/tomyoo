import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  ArrowRight,
  Shuffle,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  CURATED_EXERCISES,
  DIFFICULTY_LABELS,
  DifficultyLevel,
  Exercise,
  ExerciseCategory,
  generateExercise,
} from '../data/exercises';
import { checkPolynomialAnswer, CheckResult } from '../utils/polynomial';

type CategoryFilter = 'all' | ExerciseCategory;
type DifficultyFilter = 'all' | DifficultyLevel;

interface AttemptRecord {
  id: string;
  expression: string;
  userAnswer: string;
  isCorrect: boolean;
}

export const PracticeArena: React.FC = () => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');
  const [currentExercise, setCurrentExercise] = useState<Exercise>(CURATED_EXERCISES[0]);
  const [curatedCursor, setCuratedCursor] = useState<number>(0);

  const [userInput, setUserInput] = useState<string>('');
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  const [solvedCount, setSolvedCount] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [history, setHistory] = useState<AttemptRecord[]>([]);

  const inputRef = useRef<HTMLInputElement | null>(null);

  const filteredPool = useMemo(() => {
    return CURATED_EXERCISES.filter((ex) => {
      const catOk = categoryFilter === 'all' || ex.category === categoryFilter;
      const diffOk = difficultyFilter === 'all' || ex.difficulty === difficultyFilter;
      return catOk && diffOk;
    });
  }, [categoryFilter, difficultyFilter]);

  const resetFeedback = () => {
    setUserInput('');
    setCheckResult(null);
    setShowHint(false);
    setShowSolution(false);
  };

  const handleCategoryChange = (cat: CategoryFilter) => {
    setCategoryFilter(cat);
    const nextPool = CURATED_EXERCISES.filter((ex) => {
      const catOk = cat === 'all' || ex.category === cat;
      const diffOk = difficultyFilter === 'all' || ex.difficulty === difficultyFilter;
      return catOk && diffOk;
    });
    if (nextPool.length > 0) {
      setCuratedCursor(0);
      setCurrentExercise(nextPool[0]);
    }
    resetFeedback();
  };

  const handleDifficultyChange = (diff: DifficultyFilter) => {
    setDifficultyFilter(diff);
    const nextPool = CURATED_EXERCISES.filter((ex) => {
      const catOk = categoryFilter === 'all' || ex.category === categoryFilter;
      const diffOk = diff === 'all' || ex.difficulty === diff;
      return catOk && diffOk;
    });
    if (nextPool.length > 0) {
      setCuratedCursor(0);
      setCurrentExercise(nextPool[0]);
    }
    resetFeedback();
  };

  const handleNextExercise = () => {
    if (filteredPool.length > 0 && curatedCursor + 1 < filteredPool.length) {
      const nextIdx = curatedCursor + 1;
      setCuratedCursor(nextIdx);
      setCurrentExercise(filteredPool[nextIdx]);
    } else {
      handleGenerateRandom();
    }
    resetFeedback();
  };

  const handleGenerateRandom = () => {
    const categories: ExerciseCategory[] = ['multiply', 'square', 'simplify'];
    const diffs: DifficultyLevel[] = ['basic', 'intermediate', 'advanced'];
    const targetCat =
      categoryFilter === 'all'
        ? categories[Math.floor(Math.random() * categories.length)]
        : categoryFilter;
    const targetDiff =
      difficultyFilter === 'all'
        ? diffs[Math.floor(Math.random() * diffs.length)]
        : difficultyFilter;

    setCurrentExercise(generateExercise(targetCat, targetDiff));
    resetFeedback();
  };

  const insertTokenAtCursor = (token: string) => {
    const input = inputRef.current;
    if (!input) {
      setUserInput((prev) => prev + token);
      return;
    }
    const start = input.selectionStart ?? userInput.length;
    const end = input.selectionEnd ?? userInput.length;
    const updated = userInput.slice(0, start) + token + userInput.slice(end);
    setUserInput(updated);
    window.requestAnimationFrame(() => {
      input.focus();
      const pos = start + token.length;
      input.setSelectionRange(pos, pos);
    });
  };

  const handleCheck = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!userInput.trim()) return;

    const result = checkPolynomialAnswer(userInput, currentExercise.expectedExpr);
    setCheckResult(result);

    if (result.status !== 'invalid_syntax') {
      const isRight = result.status === 'correct';
      setSolvedCount((c) => c + 1);
      if (isRight) {
        setCorrectCount((c) => c + 1);
        setStreak((s) => s + 1);
      } else {
        setStreak(0);
      }
      setHistory((prev) => [
        {
          id: `${currentExercise.id}-${Date.now()}`,
          expression: currentExercise.expression,
          userAnswer: userInput.trim(),
          isCorrect: isRight,
        },
        ...prev.slice(0, 5),
      ]);
    }
  };

  const accuracy = solvedCount > 0 ? Math.round((correctCount / solvedCount) * 100) : 0;

  const keypadButtons = ['²', '+', '-', '(', ')', ...currentExercise.variables];

  return (
    <section id="practice" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            03. Интерактив дасгал · Үржүүлэх, квадрат зэрэг дэвшүүлэх ба хялбарчлах
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Томьёо хэрэглэн дасгал ажиллах
          </h2>
        </div>

        {/* Category & Difficulty Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Дасгалын төрөл"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/80 p-1"
          >
            {(
              [
                ['all', 'Бүгд'],
                ['multiply', 'Үржүүлэх'],
                ['square', 'Квадрат дэвшүүлэх'],
                ['simplify', 'Хялбарчлах'],
              ] as [CategoryFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleCategoryChange(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Хүндийн түвшин"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/80 p-1"
          >
            {(
              [
                ['all', 'Бүх түвшин'],
                ['basic', 'Үндсэн'],
                ['intermediate', 'Дунд'],
                ['advanced', 'Ахисан'],
              ] as [DifficultyFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleDifficultyChange(key)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  difficultyFilter === key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Main Stage (8 cols) */}
        <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 space-y-6">
          {/* Exercise Metadata & Generator */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">
                {CATEGORY_LABELS[currentExercise.category]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{DIFFICULTY_LABELS[currentExercise.difficulty]} түвшин</span>
              <span aria-hidden="true">·</span>
              <span className="math-expr text-slate-600">{currentExercise.formulaUsed}</span>
            </div>

            <button
              type="button"
              onClick={handleGenerateRandom}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-3.5 h-3.5 text-sky-600" />
              Шинэ бодлого үүсгэх
            </button>
          </div>

          {/* Prompt Expression */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-6 py-7 text-center">
            <p className="text-xs font-medium text-slate-500 mb-2">
              {currentExercise.promptTitle}
            </p>
            <div className="math-expr text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {currentExercise.expression}
            </div>
          </div>

          {/* Answer Input & Math Keypad */}
          <form onSubmit={handleCheck} className="space-y-4">
            <div>
              <label
                htmlFor="exercise-answer-input"
                className="block text-xs font-medium text-slate-600 mb-2"
              >
                Хариугаа олон гишүүнтийн стандарт хэлбэрээр бичнэ үү (жишээ нь: x² + 6x + 9 эсвэл x^2 + 6x + 9)
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  ref={inputRef}
                  id="exercise-answer-input"
                  type="text"
                  value={userInput}
                  onChange={(e) => {
                    setUserInput(e.target.value);
                    if (checkResult) setCheckResult(null);
                  }}
                  placeholder="Хариугаа энд бичнэ үү..."
                  autoComplete="off"
                  spellCheck={false}
                  className="math-expr flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                />
                <button
                  type="submit"
                  disabled={!userInput.trim()}
                  className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
                >
                  Хариу шалгах
                </button>
              </div>
            </div>

            {/* Quick Math Keypad */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-500 mr-1">Хялбар тэмдэгт:</span>
              {keypadButtons.map((tok) => (
                <button
                  key={tok}
                  type="button"
                  onClick={() => insertTokenAtCursor(tok)}
                  className="math-expr min-w-[36px] h-9 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-sm font-semibold text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800 transition-colors"
                >
                  {tok}
                </button>
              ))}
              {userInput && (
                <button
                  type="button"
                  onClick={() => {
                    setUserInput('');
                    setCheckResult(null);
                    inputRef.current?.focus();
                  }}
                  className="ml-auto inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Цэвэрлэх
                </button>
              )}
            </div>
          </form>

          {/* Diagnostic Feedback Banner (No hue-only signaling, explicit icon + label) */}
          {checkResult && (
            <div
              role="status"
              className={`rounded-lg border p-4 flex items-start gap-3 ${
                checkResult.status === 'correct'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : checkResult.status === 'needs_expansion'
                  ? 'border-amber-200 bg-amber-50 text-amber-950'
                  : 'border-rose-200 bg-rose-50 text-rose-950'
              }`}
            >
              {checkResult.status === 'correct' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    checkResult.status === 'needs_expansion' ? 'text-amber-600' : 'text-rose-600'
                  }`}
                />
              )}
              <div className="space-y-1 flex-1">
                <p className="text-sm font-semibold">
                  {checkResult.status === 'correct'
                    ? 'Зөв хариу'
                    : checkResult.status === 'needs_expansion'
                    ? 'Хаалтыг задална уу'
                    : checkResult.status === 'invalid_syntax'
                    ? 'Бичлэгийн алдаа'
                    : 'Дахин шалгаарай'}
                </p>
                <p className="text-sm leading-relaxed">{checkResult.feedback}</p>
                {checkResult.status === 'correct' && (
                  <p className="math-expr text-xs font-semibold pt-1">
                    {currentExercise.expression} = {checkResult.formattedExpected}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Secondary Helpers & Next */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                {showHint ? 'Зөвлөмж нуух' : 'Зөвлөмж харах'}
              </button>
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                {showSolution ? 'Бодолт нуух' : 'Бодолт харах'}
              </button>
            </div>

            <button
              type="button"
              onClick={handleNextExercise}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Дараагийн бодлого
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Expandable Hint */}
          {showHint && (
            <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-4">
              <p className="text-xs font-semibold text-amber-900 mb-1">Зөвлөмж</p>
              <p className="text-sm text-slate-800 leading-relaxed">{currentExercise.hint}</p>
            </div>
          )}

          {/* Expandable Step-by-Step Worked Solution */}
          {showSolution && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
              <p className="text-xs font-semibold text-slate-700">Алхамчилсан бодолт</p>
              <ol className="space-y-1.5 list-decimal list-inside text-sm text-slate-800">
                {currentExercise.steps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    <span className="math-expr text-slate-900">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Right Progress & Quick Reference Deck (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Session Progress Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3">
              Дасгалын явц
            </h3>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center tabular-nums">
              <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3">
                <div className="math-expr text-xl font-bold text-slate-900">{solvedCount}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">Шалгасан</div>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3">
                <div className="math-expr text-xl font-bold text-emerald-700">{correctCount}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">Зөв</div>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3">
                <div className="math-expr text-xl font-bold text-sky-700">
                  {solvedCount > 0 ? `${accuracy}%` : '—'}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">Амжилт</div>
              </div>
            </div>
            {streak >= 2 && (
              <p className="mt-3 text-xs font-medium text-emerald-700 text-center">
                Дараалан {streak} бодлого зөв бодлоо
              </p>
            )}

            {history.length > 0 && (
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs font-medium text-slate-500 mb-2">Сүүлийн оролдлогууд</p>
                <ul className="space-y-2">
                  {history.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 text-xs border-b border-slate-100 pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <span className="math-expr text-slate-700 truncate">{item.expression}</span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium shrink-0 ${
                          item.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {item.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Зөв
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3.5 h-3.5" />
                            Буруу
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Quick Formula Cheat Sheet */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3">
              Үндсэн 3 томьёо (Санамж)
            </h3>
            <div className="mt-4 space-y-3">
              <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3">
                <p className="text-xs text-slate-500">Нийлбэрийн квадрат</p>
                <p className="math-expr mt-1 text-sm font-semibold text-slate-900">
                  (a + b)² = a² + 2ab + b²
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3">
                <p className="text-xs text-slate-500">Ялгаврын квадрат</p>
                <p className="math-expr mt-1 text-sm font-semibold text-slate-900">
                  (a − b)² = a² − 2ab + b²
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3">
                <p className="text-xs text-slate-500">Квадратуудын ялгавар</p>
                <p className="math-expr mt-1 text-sm font-semibold text-slate-900">
                  (a − b)(a + b) = a² − b²
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
