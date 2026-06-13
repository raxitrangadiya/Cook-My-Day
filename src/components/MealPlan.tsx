import React from 'react'
import { Plan } from '../utils/budget'

type Props = { plan: Plan | null }

export default function MealPlan({ plan }: Props) {
  if (!plan) {
    return (
      <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
        <div className="max-w-md space-y-3">
          <div className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">Ready</div>
          <h3 className="text-xl font-semibold text-slate-900">Your day plan will show up here</h3>
          <p className="text-sm leading-6 text-slate-600">
            Start with budget, diet, and ingredients. We will return a simple meal set plus
            grocery gaps.
          </p>
        </div>
      </div>
    )
  }

  const mealCards = [
    { title: 'Breakfast', meal: plan.breakfast },
    { title: 'Lunch', meal: plan.lunch },
    { title: 'Dinner', meal: plan.dinner }
  ]

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {mealCards.map(({ title, meal }) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-start justify-between gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                {title}
              </h3>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Rs {meal.cost}
              </span>
            </div>
            <p className="text-xl font-semibold text-slate-900">{meal.name}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{meal.ingredients.join(', ')}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">Grocery List</h3>
            <p className="mt-1 text-sm text-slate-500">Missing items based on your available ingredients.</p>
            {plan.groceryList.length === 0 ? (
              <p className="mt-4 text-sm text-slate-600">You already have everything needed.</p>
            ) : (
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {plan.groceryList.map((grocery) => (
                  <li
                    key={grocery}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700"
                  >
                    {grocery}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">Substitutions</h3>
            <p className="mt-1 text-sm text-slate-500">Useful alternatives for missing ingredients.</p>
            {Object.keys(plan.substitutions).length === 0 ? (
              <p className="mt-4 text-sm text-slate-600">No substitutions suggested.</p>
            ) : (
              <div className="mt-4 space-y-3">
                {Object.entries(plan.substitutions).map(([ingredient, options]) => (
                  <div
                    key={ingredient}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3"
                  >
                    <div className="text-sm font-semibold text-slate-800">{ingredient}</div>
                    <div className="mt-1 text-sm text-slate-600">{options.join(', ')}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white shadow-sm">
          <h3 className="text-base font-semibold">Budget Summary</h3>
          <div className="mt-4 space-y-3">
            <div className="summary-row">
              <span>Total Cost</span>
              <strong>Rs {plan.totalCost}</strong>
            </div>
            <div className="summary-row">
              <span>Remaining</span>
              <strong>Rs {plan.remaining}</strong>
            </div>
            <div className="summary-row">
              <span>Status</span>
              <strong className={plan.withinBudget ? 'text-emerald-300' : 'text-amber-300'}>
                {plan.withinBudget ? 'Within Budget' : 'Over Budget'}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
