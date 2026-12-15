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
.food-option-wrapper .fa-plus {
  cursor: pointer;
}
`

/**
 *
 */
export function createFoodOption(options) {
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
  leftOptionWrapper.appendChild(
    createDiv({
      html: `${options.calories} kcal / ${options.base_amount} ${options.base_unit}`,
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
    state.set('add-food-click', options)
  })
}
