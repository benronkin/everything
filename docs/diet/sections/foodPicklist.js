import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createSpan } from '../../assets/partials/span.js'
import { createHeader } from '../../assets/partials/header.js'

const css = `
#food-picklist {
  display: flex;
  flex-direction: column;
}
`

/**
 *
 */
export function createFoodPicklist() {
  injectStyle(css)

  const el = createDiv({
    id: 'food-picklist'
  })

  build(el)

  return el
}

/**
 *
 */
function build(el) {
  el.appendChild(createHeader({ html: 'SELECT FOOD', type: 'h3' }))
}
