import { injectStyle } from '../../assets/js/ui.js'
import { state } from '../../assets/js/state.js'
import { createDiv } from '../../assets/partials/div.js'
import { macroTile } from './macroTile.js'

const css = `
#macros {
  display: flex;
  gap: 20px;
  justify-content: space-between;
}
`

/**
 *
 */
export function macros() {
  injectStyle(css)

  const el = createDiv({
    id: 'macros-wrapper'
  })

  react(el)

  return el
}

/**
 *
 */
function react(el) {
  state.on('main-documents', 'macros', renderMacros)
}

/**
 *
 */
function renderMacros(docs) {
  const totals = totalMacros(docs)
  const daysInMonth = docs.length || 1

  const avgs = {
    calories: Math.round(totals.calories / daysInMonth),
    protein: Math.round(totals.protein / daysInMonth),
    fat: Math.round(totals.fat / daysInMonth),
    fiber: Math.round(totals.fiber / daysInMonth)
  }

  const wrapper = document.getElementById('macros-wrapper')
  wrapper.innerHTML = ''

  const group = createDiv({ id: 'macros' })
  wrapper.appendChild(group)

  const macros = [
    {
      dayTitle: 'Calories',
      monthTitle: 'Avg kcal',
      unit: '',
      value: 'calories'
    },
    {
      dayTitle: 'Protein',
      monthTitle: 'Avg protein',
      unit: 'g',
      value: 'protein'
    },
    { dayTitle: 'Fat', monthTitle: 'Avg fat', unit: 'g', value: 'fat' },
    { dayTitle: 'Fiber', monthTitle: 'Avg Fiber', unit: 'g', value: 'fiber' }
  ]

  macros.forEach((m) => {
    const title = daysInMonth === 1 ? m.dayTitle : m.monthTitle

    group.appendChild(macroTile(`${String(avgs[m.value])} ${m.unit}`, title))
  })
}

/**
 *
 */
function totalMacros(docs) {
  const foods = state.get('foods')
  const consumedFoods = docs.flatMap((doc) => {
    doc.foods = (
      typeof doc.foods === 'string' ? JSON.parse(doc.foods) : doc.foods
    ).map((food) => totalFoodMacros(food, foods))
    return doc.foods
  })

  const {
    calories: manualCalories,
    protein: manualProtein,
    fat: manualFat,
    fiber: manualFiber
  } = docs
    .map((doc) => {
      const manual =
        typeof doc.manual === 'string' ? JSON.parse(doc.manual) : doc.manual
      return manual
    })
    .reduce(
      (acc, cur) => {
        acc.calories += cur?.calories || 0
        acc.protein += cur?.protein || 0
        acc.fat += cur?.fat || 0
        acc.fiber += cur?.fiber || 0
        return acc
      },
      { calories: 0, protein: 0, fat: 0, fiber: 0 }
    )

  console.log('manualCalories', manualCalories)

  const totals = consumedFoods.reduce(
    (acc, cur) => {
      acc.calories += cur.calories
      acc.protein += cur.protein
      acc.fat += cur.fat
      acc.fiber += cur.fiber
      return acc
    },
    {
      calories: manualCalories,
      protein: manualProtein,
      fat: manualFat,
      fiber: manualFiber
    }
  )

  return totals
}

/**
 *
 */
function totalFoodMacros(food, foods) {
  const item = foods.find((f) => f.id === food.id)
  if (!item) throw new Error(`Food not found: ${food.id}`)

  const factor = food.quantity / item.base_amount

  food = {
    ...food,
    calories: item.calories * factor,
    protein: item.protein * factor,
    fat: item.fat * factor,
    fiber: item.fiber * factor
  }
  return food
}
