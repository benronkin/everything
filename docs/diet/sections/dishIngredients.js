import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createIcon } from '../../assets/partials/icon.js'
import { createSpan } from '../../assets/partials/span.js'
import { createIncrementer } from './incrementer.js'

const css = `
.dish-ingredients-wrapper {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  justify-content: space-between;
  margin-bottom: 10px;
}
.ingredient-wrapper {
  display: flex;
  justify-content: space-between;
  flex-grow: 1;
  margin: 0 0 10px 10px;
}
.ingredient-wrapper span {
  color: var(--gray4);
}
`

/**
 *
 */
export function createDishIngredients(options) {
  injectStyle(css)

  const el = createDiv({
    id: options.id,
    className: 'dish-ingredients-wrapper hidden'
  })

  build(el, options)

  return el
}

/**
 *
 */
function build(el, options) {
  const ingredient = el.appendChild(
    createDiv({ className: 'ingredient-wrapper' })
  )
  ingredient.appendChild(createSpan({ html: 'Dish quantity' }))
  ingredient.appendChild(createIncrementer({ parentId: options.id, value: 1 }))
  console.log('options', options)
  for (const food of options.foods) {
    const ingredient = el.appendChild(
      createDiv({ className: 'ingredient-wrapper' })
    )
    ingredient.appendChild(createSpan({ html: food.forBen }))
    ingredient.appendChild(
      createIncrementer({ parentId: food.id, value: food.quantity })
    )
  }
}
