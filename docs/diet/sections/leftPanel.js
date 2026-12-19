import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createHeader } from '../../assets/partials/header.js'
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
  el.appendChild(createHeader({ html: getPageTitle(), type: 'h4' }))

  const macrosEl = macros()
  macrosEl.classList.add('mt-20')
  macrosEl.classList.add('mb-20')
  el.appendChild(macrosEl)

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

/**
 *
 */
function getPageTitle(period = 'five-days') {
  if (period === 'five-days') {
    return 'LAST FIVE DAYS'
  }

  if (period === 'month') {
    const monthYear = new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric'
    }).format(new Date())
    return monthYear
  }
}
