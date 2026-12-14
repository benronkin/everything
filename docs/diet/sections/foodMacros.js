import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createSpan } from '../../assets/partials/span.js'
import { createHeader } from '../../assets/partials/header.js'

const css = `
.food-macros {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex: 1;
}
.food-macros span {
  text-align: center;
  font-size: 70%;
}
.top-tile-wrapper {
  display: flex;
  gap: 10px;
}
`

/**
 *
 */
export function createFoodMacros(parentId) {
  injectStyle(css)

  const el = createDiv({
    className: 'food-macros'
  })
  el.dataset.parentId = parentId

  build(el)
  react(el)

  return el
}

/**
 *
 */
function build(el) {
  el.appendChild(createHeader({ className: 'food-macro-header' }))
  el.appendChild(createSpan({ className: 'food-macro-span' }))
  // foodMacros is built after inital main docs are set, hence:
  populateFoodMacros(el)
}

/**
 *
 */
function react(el) {
  state.on('main-documents', 'foodMacros', () => {
    // User applied incrementer or added existing food
    populateFoodMacros(el)
  })
}

/**
 *
 */
function populateFoodMacros(el) {
  const doc = state.get('main-documents')[0]
  const foods = state.get('foods')
  const food = foods.find((f) => f.id === el.dataset.parentId)

  if (!food) return // race condition with build

  const factor =
    doc.foods.find((f) => f.id === el.dataset.parentId).quantity /
    food.base_amount

  console.log('factor', doc.quantity, food.base_amount)

  const calories = Math.round(food.calories * factor)
  const protein = Math.round(food.protein * factor)
  const fat = Math.round(food.fat * factor)
  const fiber = Math.round(food.fiber * factor)

  el.querySelector('.food-macro-header').innerHTML = `${calories}`
  el.querySelector('.food-macro-span').innerHTML =
    `${protein} · ${fat} · ${fiber} g`
}
