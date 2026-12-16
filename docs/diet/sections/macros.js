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
function react() {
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

    const color = getMacroColor(m, avgs)

    group.appendChild(
      macroTile(`${String(avgs[m.value])} ${m.unit}`, title, color)
    )
  })
}

/**
 *
 */
function totalMacros(docs) {
  const foods = state.get('foods')
  const consumedFoods = docs.flatMap((doc) => {
    const _ = doc.foods.map((food) => totalFoodMacros(food, foods))
    return _
  })

  const {
    calories: manualCalories,
    protein: manualProtein,
    fat: manualFat,
    fiber: manualFiber
  } = docs.reduce(
    (acc, cur) => {
      acc.calories += cur?.manual?.calories || 0
      acc.protein += cur?.manual?.protein || 0
      acc.fat += cur?.manual?.fat || 0
      acc.fiber += cur?.manual?.fiber || 0
      return acc
    },
    { calories: 0, protein: 0, fat: 0, fiber: 0 }
  )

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

/**
 *
 */
function getMacroColor(macro, consumed) {
  let color = null

  const user = state.get('user')
  if (!user) {
    // during build
    return color
  }

  const { calories, protein, fat, fiber } = user.diet

  if (macro.value === 'calories' && calories > 0) {
    const ratio = consumed.calories / calories

    if (ratio > 1) {
      color = 'bg-red3'
    } else if (ratio >= 0.9) {
      color = 'bg-yellow3'
    } else {
      color = null
    }
  }

  if (macro.value === 'protein' && protein > 0) {
    const ratio = consumed.protein / protein

    if (ratio < 0.5) {
      color = 'bg-red2'
    } else if (ratio < 1) {
      color = 'bg-yellow3'
    } else {
      color = 'bg-teal2'
    }
  }

  if (macro.value === 'fat' && fat > 0) {
    const ratio = consumed.fat / fat

    if (ratio > 1) {
      color = 'bg-red3'
    } else if (ratio >= 0.9) {
      color = 'bg-yellow3'
    } else {
      color = null
    }
  }

  if (macro.value === 'fiber' && fiber > 0) {
    const ratio = consumed.fiber / fiber

    if (ratio < 0.5) {
      color = 'bg-red2'
    } else if (ratio < 1) {
      color = 'bg-yellow3'
    } else {
      color = null
    }
  }

  return color
}
