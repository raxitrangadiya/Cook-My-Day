import React, { useState } from 'react'
import InputForm from './components/InputForm'
import MealPlan from './components/MealPlan'
import { generatePlan, Plan } from './utils/budget'
import type { Diet } from './data/meals'

export default function App() {
  const [plan, setPlan] = useState<Plan | null>(null)
  const [loading, setLoading] = useState(false)

  function handleGenerate(budget: number, diet: Diet, ingredients: string) {
    setLoading(true)

    setTimeout(() => {
      const nextPlan = generatePlan(budget, diet, ingredients)
      setPlan(nextPlan)
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="rounded-2xl border border-white/10 bg-slate-900/90 p-5 shadow-2xl shadow-slate-950/30 sm:p-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex w-fit rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                Daily Meal Planner
              </span>
              <h1 className="text-3xl font-semibold text-white sm:text-4xl">Cook My Day</h1>
              <p className="text-sm leading-6 text-slate-300 sm:text-base">
                Enter your budget, diet, and ingredients. The app picks a simple breakfast,
                lunch, and dinner plan with a grocery gap list.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:w-fit">
              <div className="stat-card">
                <div className="stat-label">Speed</div>
                <div className="stat-value">&lt; 5 sec</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Scope</div>
                <div className="stat-value">1 day</div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Plan Inputs</h2>
            <InputForm onGenerate={handleGenerate} loading={loading} />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Meal Plan</h2>
              <p className="text-sm text-slate-600">
                Responsive daily recommendation based on your inputs.
              </p>
            </div>

            {loading ? (
              <div className="flex min-h-[320px] items-center justify-center">
                <div className="spinner" />
              </div>
            ) : (
              <MealPlan plan={plan} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
