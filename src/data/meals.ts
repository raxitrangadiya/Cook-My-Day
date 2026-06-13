export type Diet = 'vegetarian' | 'vegan' | 'non-veg'

export type Meal = {
  id: string
  name: string
  type: 'breakfast' | 'lunch' | 'dinner'
  cost: number
  ingredients: string[]
  diets: Diet[]
}

export const MEALS: Meal[] = [
  {
    id: 'b-poha',
    name: 'Poha',
    type: 'breakfast',
    cost: 30,
    ingredients: ['poha', 'onion', 'peanut', 'mustard seeds', 'green chilli'],
    diets: ['vegetarian', 'vegan']
  },
  {
    id: 'b-omelette',
    name: 'Masala Omelette',
    type: 'breakfast',
    cost: 40,
    ingredients: ['egg', 'onion', 'tomato', 'salt'],
    diets: ['non-veg']
  },
  {
    id: 'b-upma',
    name: 'Upma',
    type: 'breakfast',
    cost: 35,
    ingredients: ['rava', 'onion', 'peanut', 'mustard seeds'],
    diets: ['vegetarian', 'vegan']
  },
  {
    id: 'l-dal-rice',
    name: 'Dal Rice',
    type: 'lunch',
    cost: 80,
    ingredients: ['rice', 'dal', 'turmeric', 'salt'],
    diets: ['vegetarian', 'vegan']
  },
  {
    id: 'l-chicken-curry',
    name: 'Chicken Curry',
    type: 'lunch',
    cost: 150,
    ingredients: ['chicken', 'onion', 'tomato', 'spices'],
    diets: ['non-veg']
  },
  {
    id: 'l-veg-thali',
    name: 'Vegetable Thali',
    type: 'lunch',
    cost: 90,
    ingredients: ['mixed vegetables', 'rice', 'dal', 'spices'],
    diets: ['vegetarian', 'vegan']
  },
  {
    id: 'd-khichdi',
    name: 'Vegetable Khichdi',
    type: 'dinner',
    cost: 60,
    ingredients: ['rice', 'moong dal', 'mixed vegetables', 'ghee', 'salt'],
    diets: ['vegetarian']
  },
  {
    id: 'd-veg-curry',
    name: 'Mixed Vegetable Curry',
    type: 'dinner',
    cost: 70,
    ingredients: ['mixed vegetables', 'onion', 'tomato', 'spices'],
    diets: ['vegetarian', 'vegan']
  },
  {
    id: 'd-fish',
    name: 'Pan Fried Fish',
    type: 'dinner',
    cost: 140,
    ingredients: ['fish', 'salt', 'pepper', 'oil'],
    diets: ['non-veg']
  }
]
