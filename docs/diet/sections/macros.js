import { injectStyle } from '../../assets/js/ui.js'
import { state } from '../../assets/js/state.js'
import { createDiv } from '../../assets/partials/div.js'
import { createSpan } from '../../assets/partials/span.js'
import { createHeader } from '../../assets/partials/header.js'
import { macroTile } from './macroTile.js'

const css = `
#macros {
  margin: 20px 0 30px;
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

  const monthYear = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric'
  }).format(new Date())

  const wrapper = document.getElementById('macros-wrapper')
  wrapper.appendChild(createHeader({ html: monthYear, type: 'h4' }))

  const group = createDiv({ id: 'macros' })
  wrapper.appendChild(group)

  const macros = [
    { title: 'Avg kcal', unit: '', value: 'calories' },
    { title: 'Avg protein', unit: 'g', value: 'protein' },
    { title: 'Avg fat', unit: 'g', value: 'fat' },
    { title: 'Avg Fiber', unit: 'g', value: 'fiber' }
  ]

  macros.forEach((m) => {
    group.appendChild(
      macroTile(
        `${String(avgs[m.value])} ${m.unit}`,
        createSpan({ html: m.title })
      )
    )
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

  const totals = consumedFoods.reduce(
    (acc, cur) => {
      acc.calories += cur.calories
      acc.protein += cur.protein
      acc.fat += cur.fat
      acc.fiber += cur.fiber
      return acc
    },
    { calories: 0, protein: 0, fat: 0, fiber: 0 }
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
