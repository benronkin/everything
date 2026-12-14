import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createHeader } from '../../assets/partials/header.js'
import { createInputWithLabel } from '../../assets/partials/inputWithLabel.js'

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

  const diet = state.get('main-documents')[0]
  const manual =
    typeof diet.manual === 'string' ? JSON.parse(diet.manual) : diet.manual

  el.appendChild(
    createHeader({
      html: 'MANUAL NUTRITION TOTALS',
      type: 'H5',
      className: 'mt-30 mb-10'
    })
  )

  el.appendChild(
    createInputWithLabel({
      id: 'input-calories',
      label: 'Calories (kcal)',
      placeholder: 'Extra calories for the day',
      className: 'mt-30',
      value: manual?.calories || ''
    })
  )

  el.appendChild(
    createInputWithLabel({
      id: 'input-protein',
      label: 'Protein (g)',
      placeholder: 'Extra protein for the day',
      className: 'mt-30',
      value: manual?.protein || ''
    })
  )

  el.appendChild(
    createInputWithLabel({
      id: 'input-fat',
      label: 'Fat (g)',
      placeholder: 'Extra fat for the day',
      className: 'mt-30',
      value: manual?.fat || ''
    })
  )

  el.appendChild(
    createInputWithLabel({
      id: 'input-fiber',
      label: 'Fiber (g)',
      placeholder: 'Extra fiber for the day',
      className: 'mt-30',
      value: manual?.fiber || ''
    })
  )
}
