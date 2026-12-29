import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createIcon } from '../../assets/partials/icon.js'

const css = `
.food-option-wrapper {
  display: flex;
  flex-grow: 1;
  justify-content: space-between;
  padding: 15px 0;
  border-top: 1px solid var(--gray0);
}
`

/**
 *
 */
export function createDishOption(options) {
  injectStyle(css)

  const el = createDiv({ id: options.id, className: 'food-option-wrapper' })

  build(el, options)

  return el
}

/**
 *
 */
function build(el, options) {
  const leftOptionWrapper = el.appendChild(
    createDiv({ className: 'left-option-wrapper' })
  )

  leftOptionWrapper.appendChild(
    createDiv({ className: 'option-title', html: options.title })
  )

  const foods = state.get('foods')
  let { calories, protein } = options.foods.reduce(
    (acc, ingredient) => {
      const food = foods.find((f) => f.id === ingredient.id)
      const factor = ingredient.quantity / food.base_amount
      acc.calories += food.calories * factor
      acc.protein += food.protein * factor
      return acc
    },
    { calories: 0, protein: 0 }
  )

  calories = Math.round(calories)
  protein = Math.round(protein)

  leftOptionWrapper.appendChild(
    createDiv({
      html: `${calories} kcal · ${protein} g P · ${options.foods.length} foods`,
      className: 'smaller c-gray3'
    })
  )

  const rightOptionWrapper = el.appendChild(
    createDiv({ className: 'right-option-wrapper' })
  )

  const btn = rightOptionWrapper.appendChild(
    createIcon({ classes: { primary: 'fa-plus', other: ['primary'] } })
  )
  btn.addEventListener('click', () => {
    state.set('add-dish-click', options)
  })
}
