import { state } from '../../assets/js/state.js'
import { injectStyle, setMessage } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createIcon } from '../../assets/partials/icon.js'
import { createInput } from '../../assets/partials/input.js'

const css = `
.incrementer {
  border: 1px solid var(--gray2);
  border-radius: var(--border-radius);
  padding: 10px;
}
.incrementer-input {
  width: 50px;
  margin: 0;
  text-align: center;
  border-bottom: none;
}
`

/**
 *
 */
export function createIncrementer(obj) {
  injectStyle(css)

  const el = createDiv({
    className: 'incrementer'
  })

  el.dataset.parentId = obj.parentId || 'parent_id_missing'

  build(el, obj)
  listen(el, obj)

  return el
}

// need not repeat every time an incrementer is created
state.on('field-changed', 'incrementer', handleInputChange)

/**
 *
 */
function build(el, { value }) {
  el.appendChild(createIcon({ classes: { primary: 'fa-minus' } }))

  el.appendChild(createInput({ className: 'incrementer-input', value }))

  el.appendChild(createIcon({ classes: { primary: 'fa-plus' } }))
}

/**
 *
 */
function listen(el, { increment }) {
  increment = increment || 1
  el.querySelector('.fa-minus').addEventListener('click', () =>
    handleIncrementClick(el, increment * -1)
  )
  el.querySelector('.fa-plus').addEventListener('click', () =>
    handleIncrementClick(el, increment)
  )
}

/**
 *
 */
function handleIncrementClick(el, increment) {
  const inputEl = el.querySelector('.incrementer-input')
  let value = Number(inputEl.value)
  value += increment
  if (value < 0) value = 0
  inputEl.value = value
  state.set('incrementer-changed', { value, parentId: el.dataset.parentId })
}

/**
 *
 */
function handleInputChange(el) {
  const input = el.value.trim()
  const value = Number(input)

  const parent = el.closest('.incrementer')

  if (!parent) {
    // was called on a non-incrementer field, like note
    return
  }

  if (input === '' || !Number.isFinite(value)) {
    setMessage('Enter a valid number')
    el.focus()
    return
  }

  state.set('incrementer-changed', {
    value,
    parentId: parent.dataset.parentId
  })
}
