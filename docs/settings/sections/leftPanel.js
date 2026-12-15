import { injectStyle } from '../../assets/js/ui.js'
import { state } from '../../assets/js/state.js'
import { createDiv } from '../../assets/partials/div.js'
import { createList } from '../../assets/partials/list.js'
import { createListItem } from '../../assets/partials/listItem.js'
import { createSpanGroup } from '../../assets/partials/spanGroup.js'

const css = `
#left-panel {
  width: 100%;
}
`
export function leftPanel() {
  injectStyle(css)

  const el = createDiv()

  build(el)
  react(el)

  el.id = 'left-panel'

  return el
}
function build(el) {
  const listEl = createList({ enableDrag: 'false' })
  el.appendChild(listEl)

  listEl.addChildren([
    createListItem({
      id: 'main-item-profile',
      html: createSpanGroup({
        html: 'Profile',
        classes: { icon: 'fa-circle-user' }
      })
    }),
    createListItem({
      id: 'main-item-bookmarks',
      html: createSpanGroup({
        html: 'Bookmarks',
        classes: { icon: 'fa-bookmark' }
      })
    }),
    createListItem({
      id: 'main-item-diet',
      html: createSpanGroup({
        html: 'Diet',
        classes: { icon: 'fa-utensils' }
      })
    })
  ])
}

function react(el) {
  state.on('app-mode', 'leftPanel', (appMode) => {
    if (appMode !== 'left-panel') {
      el.classList.add('hidden')
      return
    }

    el.classList.remove('hidden')
  })
}
