import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createSpan } from '../../assets/partials/span.js'
import { createHeader } from '../../assets/partials/header.js'

const css = `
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
  const rightOptionWrapper = el.appendChild(
    createDiv({ className: 'right-option-wrapper' })
  )
}
