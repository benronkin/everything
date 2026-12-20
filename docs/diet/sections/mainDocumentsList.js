import { injectStyle } from '../../assets/js/ui.js'
import { state } from '../../assets/js/state.js'
import { createDiv } from '../../assets/partials/div.js'
import { createHeader } from '../../assets/partials/header.js'
import { createMainDocumentsList } from '../../assets/partials/mainDocumentsList.js'
import { createMainDocumentLink } from '../../assets/partials/mainDocumentLink.js'
import { createSpan } from '../../assets/partials/span.js'

const css = `
.md-item:not(:last-child) {
    margin-bottom: 10px;
}
.right-side-wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.right-top {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
}
`

export function mainDocumentsList() {
  injectStyle(css)

  const el = createMainDocumentsList({
    id: 'left-panel-list',
    className: 'mt-20'
  })

  react(el)

  return el
}

function react(el) {
  state.on('main-documents', 'mainDocumentsList', (docs) => {
    addChildren(el, docs)
  })
}

/**
 *
 */
function addChildren(el, docs) {
  el.deleteChildren()

  if (!docs || !docs.length) return

  const children = docs.map((doc) => {
    const html = [
      createSpan({ html: getDateString(doc) }),
      createDiv({
        html: createRightSide(totalMacros(doc))
      })
    ]

    let url = `./diet.html?id=${doc.id}`

    return createMainDocumentLink({
      id: doc.id,
      html,
      url
    })
  })
  el.addChildren(children)
}

/**
 *
 */
function getDateString(doc) {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(doc.date)

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    timeZone: dateOnly ? 'UTC' : undefined
  }).format(new Date(doc.date))
}

/**
 *
 */
function createRightSide(macros) {
  const el = createDiv({
    className: 'right-side-wrapper',
    html: [createRightTop(macros), createRightBottom(macros)]
  })

  return el
}

/**
 *
 */
function createRightTop(macros, danger = false) {
  const el = createDiv({ className: 'right-top' })
  el.appendChild(createHeader({ html: String(macros.calories), type: 'h3' }))
  el.appendChild(createSpan({ html: 'kcal' }))

  if (danger) {
    el.classList.add('danger')
    el.style.padding = '0 10px'
    el.style.borderRadius = 'var(--border-radius)'
  }
  return el
}

/**
 *
 */
function createRightBottom(macros, danger = false) {
  const el = createDiv({ className: 'right-bottom' })
  el.appendChild(createSpan({ html: `${String(macros.protein)} g  protein` }))

  if (danger) {
    el.classList.add('danger')
    el.style.padding = '0 10px'
    el.style.borderRadius = 'var(--border-radius)'
  }
  return el
}

/**
 *
 */
function totalMacros(doc) {
  const foods = state.get('foods')
  const consumedFoods = doc.foods.map((food) => totalFoodMacros(food, foods))

  const totals = consumedFoods.reduce(
    (acc, cur) => {
      acc.calories += cur.calories
      acc.protein += cur.protein
      acc.fat += cur.fat
      acc.fiber += cur.fiber
      return acc
    },
    {
      calories: doc.manual?.calories || 0,
      protein: doc.manual?.protein || 0,
      fat: doc.manual?.fat || 0,
      fiber: doc.manual?.fiber || 0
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
    calories: Math.round(item.calories * factor),
    protein: Math.round(item.protein * factor),
    fat: Math.round(item.fat * factor),
    fiber: Math.round(item.fiber * factor)
  }
  return food
}
