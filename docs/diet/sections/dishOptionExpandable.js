import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createIcon } from '../../assets/partials/icon.js'
import { createDishIngredients } from './dishIngredients.js'

const css = `
.dish-option-wrapper {
  display: flex;
  flex-direction: column;

}
.dish-top-wrapper {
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
export function createDishOptionExpandable(options) {
  injectStyle(css)

  const el = createDiv({ id: options.id, className: 'dish-option-wrapper' })

  build(el, options)

  return el
}

/**
 *
 */
function build(el, options) {
  const topWrapper = el.appendChild(
    createDiv({ className: 'dish-top-wrapper' })
  )

  el.appendChild(createDishIngredients(options))

  const leftOptionWrapper = topWrapper.appendChild(
    createDiv({ className: 'left-option-wrapper' })
  )

  leftOptionWrapper.appendChild(createDiv({ html: options.title }))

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

  const rightOptionWrapper = topWrapper.appendChild(
    createDiv({ className: 'right-option-wrapper' })
  )

  const btn = rightOptionWrapper.appendChild(
    createIcon({ classes: { primary: 'fa-chevron-down', other: ['primary'] } })
  )
  btn.addEventListener('click', () => {
    btn.classList.toggle('fa-chevron-down')
    btn.classList.toggle('fa-chevron-up')
    el.querySelector('.dish-ingredients-wrapper').classList.toggle('hidden')
  })
}
