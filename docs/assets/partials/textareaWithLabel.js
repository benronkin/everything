import { injectStyle } from '../js/ui.js'
import { createDiv } from './div.js'
import { createSpan } from './span.js'
import { createTextarea } from './textarea.js'

const css = `
.input-with-label-wrapper {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
`

/**
 *
 */
export function createTextareaWithLabel(options) {
  injectStyle(css)

  const el = createDiv({
    className: `input-with-label-wrapper ${options.className || ''}`.trim()
  })

  delete options.className

  build(el, options)

  return el
}

/**
 *
 */
function build(el, options) {
  const span = el.appendChild(createSpan({ html: options.label }))
  span.for = options.id || ''
  el.appendChild(createTextarea(options))
}
