import React, { useState } from 'react'
import { Diet } from '../data/meals'

type Props = {
  onGenerate: (budget: number, diet: Diet, ingredients: string) => void
  loading: boolean
}

export default function InputForm({ onGenerate, loading }: Props) {
  const [budget, setBudget] = useState<number>(200)
  const [diet, setDiet] = useState<Diet>('vegetarian')
  const [ingredients, setIngredients] = useState<string>('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    onGenerate(budget, diet, ingredients)
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="budget" className="block text-sm font-medium text-slate-700">
          Budget
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
            Rs
          </span>
          <input
            id="budget"
            type="number"
            min={0}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="diet" className="block text-sm font-medium text-slate-700">
          Diet
        </label>
        <select
          id="diet"
          value={diet}
          onChange={(e) => setDiet(e.target.value as Diet)}
          className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
        >
          <option value="vegetarian">Vegetarian</option>
          <option value="vegan">Vegan</option>
          <option value="non-veg">Non-Veg</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="ingredients" className="block text-sm font-medium text-slate-700">
          Available Ingredients
        </label>
        <textarea
          id="ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          rows={6}
          placeholder="rice, onion, tomato, dal"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
        />
        <p className="text-xs leading-5 text-slate-500">
          Separate items with commas or new lines.
        </p>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-11 items-center justify-center rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Generating...' : 'Generate Plan'}
        </button>
        {loading && <div className="spinner" />}
      </div>
    </form>
  )
}
