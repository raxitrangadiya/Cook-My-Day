import { MEALS, Meal, Diet } from '../data/meals'

export type Plan = {
  breakfast: Meal
  lunch: Meal
  dinner: Meal
  groceryList: string[]
  substitutions: Record<string, string[]>
  totalCost: number
  remaining: number
  withinBudget: boolean
}

const SUBSTITUTIONS: Record<string, string[]> = {
  'egg': ['tofu', 'besan'],
  'chicken': ['tofu', 'soy chunks'],
  'fish': ['paneer', 'tofu'],
  'ghee': ['oil'],
  'milk': ['soy milk', 'almond milk']
}

function normalizeSet(text: string) {
  return new Set(text
    .split(/[,\n]/)
    .map(s => s.trim().toLowerCase())
    .filter(Boolean))
}

export function generatePlan(budget: number, diet: Diet, availableIngredientsText: string): Plan {
  const available = normalizeSet(availableIngredientsText)

  const byType = (t: Meal['type']) => MEALS.filter(m => m.type === t && m.diets.includes(diet))

  const breakfasts = byType('breakfast')
  const lunches = byType('lunch')
  const dinners = byType('dinner')

  // Try to find a combination within budget minimizing missing ingredients
  type Combo = { b: Meal; l: Meal; d: Meal; missingCount: number; totalCost: number }
  const combos: Combo[] = []
  for (const b of breakfasts) {
    for (const l of lunches) {
      for (const d of dinners) {
        const totalCost = b.cost + l.cost + d.cost
        const missing = [...b.ingredients, ...l.ingredients, ...d.ingredients]
          .map(s => s.toLowerCase())
          .filter(Boolean)
          .filter(ing => !available.has(ing))
        const missingSet = new Set(missing)
        combos.push({ b, l, d, missingCount: missingSet.size, totalCost })
      }
    }
  }

  combos.sort((a, b) => a.missingCount - b.missingCount || a.totalCost - b.totalCost)

  let chosen: Combo | undefined = combos.find(c => c.totalCost <= budget) || combos[0]
  if (!chosen) {
    // fallback to cheapest across all
    const cheapest = combos.reduce((p, c) => (c.totalCost < p.totalCost ? c : p), combos[0])
    chosen = cheapest
  }

  // Compute missing ingredients per meal and global grocery list (unique)
  const missingSet = new Set<string>()
  const substitutions: Record<string, string[]> = {}

  for (const meal of [chosen.b, chosen.l, chosen.d]) {
    for (const ing of meal.ingredients) {
      const key = ing.toLowerCase()
      if (!available.has(key)) {
        missingSet.add(ing)
        if (SUBSTITUTIONS[key]) substitutions[ing] = SUBSTITUTIONS[key]
      }
    }
  }

  const totalCost = chosen.totalCost
  const remaining = Math.max(0, budget - totalCost)
  const withinBudget = totalCost <= budget

  return {
    breakfast: chosen.b,
    lunch: chosen.l,
    dinner: chosen.d,
    groceryList: Array.from(missingSet),
    substitutions,
    totalCost,
    remaining,
    withinBudget
  }
}
