import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createHeader } from '../../assets/partials/header.js'
import { createRadioGroup } from '../../assets/partials/radioGroup.js'
import { createFoodPicklist } from './foodPicklist.js'
import { createFoodManual } from './foodManual.js'

const css = `
#main-food-entry-wrapper {
  margin: 20px;
}
`

/**
 *
 */
export function createFoodMainEntry(el) {
  injectStyle(css)

  build(el)
  react(el)

  return el
}

/**
 *
 */
function build(el) {
  el.innerHTML = ''

  const mainEntryWrapper = el.appendChild(
    createDiv({ id: 'main-food-entry-wrapper' })
  )

  mainEntryWrapper.appendChild(createHeader({ html: 'ADD FOOD', type: 'h4' }))

  mainEntryWrapper.appendChild(
    createRadioGroup({
      buttons: [
        { id: 'picklist-radio', html: 'PICKLIST', className: 'active' },
        { id: 'manual-radio', html: 'MANUAL' }
      ],
      className: 'mt-20 mb-20'
    })
  )

  const mainEntryLoadingDock = mainEntryWrapper.appendChild(
    createDiv({ id: 'main-entry-loading-dock' })
  )
  createFoodPicklist(mainEntryLoadingDock)
}

/**
 *
 */
function react(el) {
  state.on('button-click:picklist-radio', 'foodMainEntry', () => {
    createFoodPicklist(document.getElementById('main-food-entry-wrapper'))
  })
  state.on('button-click:manual-radio', 'foodMainEntry', () => {
    createFoodManual(document.getElementById('main-food-entry-wrapper'))
  })
}
