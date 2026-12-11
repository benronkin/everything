import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { mainDocumentsList } from './mainDocumentsList.js'
import { macros } from './macros.js'
import { createSpan } from '../../assets/partials/span.js'

const css = `
#left-panel {
  width: 100%;
}
#daily-header {
  display: flex;
  justify-content: space-between;
}
`

export function leftPanel() {
  injectStyle(css)

  const el = createDiv()

  build(el)

  el.id = 'left-panel'
  return el
}

function build(el) {
  el.appendChild(macros())

  el.appendChild(
    createDiv({
      id: 'daily-header',
      html: [
        createSpan({ html: 'DAY' }),
        createSpan({ html: 'CALORIES / MACROS' })
      ]
    })
  )

  el.appendChild(mainDocumentsList())
}
