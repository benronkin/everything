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
export function createFoodMacros(obj) {
  injectStyle(css)

  obj.calories = Math.round(obj.calories)
  obj.protein = Math.round(obj.protein)
  obj.fat = Math.round(obj.fat)
  obj.fiber = Math.round(obj.fiber)

  const el = createDiv({
    className: 'food-macros',
    html: [
      createHeader({ html: `${obj.calories}` }),
      createSpan({ html: `${obj.protein} · ${obj.fat} · ${obj.fiber} g` })
    ]
  })
  return el
}
