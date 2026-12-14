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
 * accept's either food id, or macros from (manual)
 */
export function createFoodMacros(options) {
  injectStyle(css)

  const el = createDiv({
    className: 'food-macros'
  })

  // manual does not have an id
  options.id && (el.dataset.parentId = options.id)

  build(el, options)
  react(el, options)

  return el
}

/**
 *
 */
function build(el, options) {
  el.appendChild(createHeader({ className: 'food-macro-header' }))
  el.appendChild(createSpan({ className: 'food-macro-span' }))

  if (!options.id) {
    populateManualMacros(el, options)
  } else {
    // foodMacros is built after inital main docs are set, hence:
    populateFoodMacros(el)
  }
}

/**
 *
 */
function react(el, options) {
  state.on('main-documents', 'foodMacros', () => {
    if (!options.id) {
      populateManualMacros(el, options)
    } else {
      // foodMacros is built after inital main docs are set, hence:
      populateFoodMacros(el)
    }
  })
}

/**
 *
 */
function populateFoodMacros(el) {
  const doc = state.get('main-documents')[0]
  const foods = state.get('foods')
  const food = foods.find((f) => f.id === el.dataset.parentId)

  const changedFood = doc.foods.find((f) => f.id === el.dataset.parentId)
  // if (!changedFood) {
  //   console.log(el.dataset.parentId)
  //   throw new Error('Unable to locate food with id: ')
  //   return
  // }

  const factor = changedFood.quantity / food.base_amount

  const calories = Math.round(food.calories * factor)
  const protein = Math.round(food.protein * factor)
  const fat = Math.round(food.fat * factor)
  const fiber = Math.round(food.fiber * factor)

  el.querySelector('.food-macro-header').innerHTML = `${calories}`
  el.querySelector('.food-macro-span').innerHTML =
    `${protein} · ${fat} · ${fiber} g`
}

/**
 *
 */
function populateManualMacros(el, manual) {
  const { calories, protein, fat, fiber } = manual
  el.querySelector('.food-macro-header').innerHTML = `${calories}`
  el.querySelector('.food-macro-span').innerHTML =
    `${protein} · ${fat} · ${fiber} g`
}
