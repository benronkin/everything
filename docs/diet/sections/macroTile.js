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
.macro-tile span {
  text-align: center;
  font-size: 70%;
}
.top-tile-wrapper {
  display: flex;
  gap: 10px;
}
`

/**
 *
 */
export function macroTile(top, bottom, color) {
  injectStyle(css)

  const topArr = top.split(' ')
  const metric = createHeader({ html: topArr[0] })
  const g = createSpan({
    html: topArr[1],
    className: `${topArr[1] ? 'smaller' : 'hidden'}`
  })

  const el = createDiv({
    className: 'macro-tile',
    html: [
      createHeader({ html: [metric, g], className: 'top-tile-wrapper' }),
      createSpan({ html: bottom })
    ]
  })

  if (color) {
    el.classList.add(color)
    console.log('el', el)
  }

  return el
}
