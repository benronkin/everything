import { createDiv } from './div.js'
import { injectStyle } from '../js/ui.js'
import { createButton } from './button.js'

const css = `
.radio-buttons-wrapper {
  display: flex;
  flex: 1;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
}

.radio-buttons-wrapper button {
  background-color: var(--gray1);
  padding: 10px;
  flex: 1;
  }
.radio-buttons-wrapper button.active {
    background-color: var(--purple3);    
}
`

/**
 *
 */
export function createRadioGroup(options) {
  injectStyle(css)

  const { buttons, className, id } = options

  const el = createDiv({
    id,
    className: `radio-buttons-wrapper ${className || ''}`.trim()
  })

  build(el, buttons)

  return el
}

/**
 *
 */
function build(el, buttons) {
  for (const { id, html, className } of buttons) {
    const btn = el.appendChild(createButton({ id, html, className }))
    btn.classList.add('radio-button')
    btn.addEventListener('click', (e) => handleButtonClick(e, el))
  }
}

/**
 *
 */
function handleButtonClick(e, el) {
  el.querySelector(`.radio-button.active`).classList.remove('active')
  e.target.classList.add('active')
}
