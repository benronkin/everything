import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'

const css = `
`

/**
 *
 */
export function createFoodManual(el) {
  injectStyle(css)

  build(el)

  return el
}

/**
 *
 */
function build(el) {
  el.innerHTML = ''

  const foodManualWrapper = el.appendChild(
    createDiv({ id: 'food-manual-wrapper' })
  )
  foodManualWrapper.appendChild(createDiv({ html: 'tbd' }))
}
