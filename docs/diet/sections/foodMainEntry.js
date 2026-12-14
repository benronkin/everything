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
export function createFoodMainEntry(el, options) {
  injectStyle(css)

  build(el, options)
  react(el)

  return el
}

/**
 *
 */
function build(el, options) {
  el.innerHTML = ''

  const mainEntryWrapper = el.appendChild(
    createDiv({ id: 'main-food-entry-wrapper' })
  )

  mainEntryWrapper.appendChild(createHeader({ html: 'ADD FOOD', type: 'h4' }))

  mainEntryWrapper.appendChild(
    createRadioGroup({
      buttons: [
        {
          id: 'picklist-radio',
          html: 'PICKLIST',
          className: `${options?.mode === 'picklist' || !options?.mode ? 'active' : ''}`
        },
        {
          id: 'manual-radio',
          html: 'MANUAL',
          className: `${options?.mode === 'manual' ? 'active' : ''}`
        }
      ],
      className: 'mt-20 mb-20'
    })
  )

  const mainEntryLoadingDock = mainEntryWrapper.appendChild(
    createDiv({ id: 'main-entry-loading-dock' })
  )

  if (options?.mode === 'manual') {
    createFoodManual(mainEntryLoadingDock, options)
  } else {
    createFoodPicklist(mainEntryLoadingDock)
  }
}

/**
 *
 */
function react(el) {
  state.on('button-click:picklist-radio', 'foodMainEntry', ({ id }) => {
    if (document.getElementById(id).classList.contains('active')) return

    createFoodPicklist(document.getElementById('main-entry-loading-dock'))
  })

  state.on('button-click:manual-radio', 'foodMainEntry', ({ id }) => {
    if (document.getElementById(id).classList.contains('active')) return

    createFoodManual(document.getElementById('main-entry-loading-dock'))
  })
}
