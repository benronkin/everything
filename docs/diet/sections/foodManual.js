import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createHeader } from '../../assets/partials/header.js'
import { createInputWithLabel } from '../../assets/partials/inputWithLabel.js'
import { createTextareaWithLabel } from '../../assets/partials/textareaWithLabel.js'

const css = `
`

/**
 *
 */
export function createFoodManual(el) {
  injectStyle(css)

  build(el)
  listen(el)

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

  el.appendChild(
    createTextareaWithLabel({
      id: 'textarea-note',
      label: 'Note',
      placeholder: 'Describe this manual entry...',
      className: 'mt-30',
      value: manual?.note || ''
    })
  )
}

/**
 *
 */
function listen(el) {
  el.querySelectorAll('input').forEach((input) =>
    input.addEventListener('change', () => handleInput(el))
  )
  el.querySelector('#textarea-note').addEventListener('change', () =>
    handleInput(el)
  )
}

/**
 *
 */
function handleInput(el) {
  const manual = {
    calories: parseInt(el.querySelector('#input-calories').value),
    protein: parseInt(el.querySelector('#input-protein').value),
    fat: parseInt(el.querySelector('#input-fat').value),
    fiber: parseInt(el.querySelector('#input-fiber').value),
    note: el.querySelector('#textarea-note').value
  }

  state.set('manual-changed', manual)
}
