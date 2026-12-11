import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createIcon } from '../../assets/partials/icon.js'
import { createInput } from '../../assets/partials/input.js'

const css = `
.incrementer-input {
  width: 50px;
  margin: 0 10px;
  text-align: center;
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

  build(el, obj)
  listen(el, obj)

  return el
}

/**
 *
 */
function build(el, { value }) {
  el.appendChild(
    createIcon({ classes: { primary: 'fa-minus', other: ['primary'] } })
  )

  el.appendChild(createInput({ className: 'incrementer-input', value }))

  el.appendChild(
    createIcon({ classes: { primary: 'fa-plus', other: ['primary'] } })
  )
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

  el.querySelector('.incrementer-input').addEventListener(
    'input',
    handleInputChange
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
  inputEl.dispatchEvent(new Event('change'))
}

/**
 *
 */
function handleInputChange(e) {
  const value = e.target.value
  state.set('incrementer-change', value)
}
