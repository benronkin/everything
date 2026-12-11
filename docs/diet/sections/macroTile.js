import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createSpan } from '../../assets/partials/span.js'
import { createHeader } from '../../assets/partials/header.js'

const css = `
.macro-tile {
  background-color: var(--gray1);
  height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: var(--border-radius);
  flex: 1;
}
`

/**
 *
 */
export function macroTile(top, bottom, danger = false) {
  injectStyle(css)

  const el = createDiv({
    className: 'macro-tile',
    html: [createHeader({ html: top }), createSpan({ html: bottom })]
  })

  if (danger) {
    el.classList.add('danger')
  }

  return el
}
