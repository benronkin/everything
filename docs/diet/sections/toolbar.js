import { state } from '../../assets/js/state.js'
import { isMobile, injectStyle } from '../../assets/js/ui.js'
import { createToolbar } from '../../assets/composites/toolbar.js'
import { createIcon } from '../../assets/partials/icon.js'

const css = `
`

export function toolbar() {
  injectStyle(css)

  // const controls = getControls()

  let children = getControls().map((c) => createIcon(c))

  // if (isMobile()) {
  //   children = controls.filter((c) => c.skipMenu).map((c) => createIcon(c))
  // } else {
  //   children = controls.filter((c) => !c.mobileOnly).map((c) => createIcon(c))
  // }

  const el = createToolbar({
    className: 'container',
    children
  })

  react(el)

  return el
}

function react(el) {
  state.on('app-mode', 'toolbar', (mode) => {
    el.querySelector('#add-diet').classList.toggle(
      'hidden',
      mode === 'main-panel'
    )
    el.querySelector('#add-food').classList.toggle(
      'hidden',
      mode === 'left-panel'
    )
    el.querySelector('#copy-diet').classList.toggle(
      'hidden',
      mode === 'left-panel'
    )
  })
}

/**
 *
 */
function getControls() {
  return [
    {
      id: 'add-diet',
      classes: { primary: 'fa-plus', other: ['primary'] },
      title: 'Add daily diet',
      skipMenu: true,
      mobileOnly: false
    },
    {
      id: 'add-food',
      classes: { primary: 'fa-plus', other: ['primary'] },
      title: 'Add food',
      skipMenu: true,
      mobileOnly: false
    },
    {
      id: 'copy-diet',
      classes: { primary: 'fa-clipboard', other: ['primary'] },
      title: 'Copy diet',
      skipMenu: true,
      mobileOnly: false
    }
  ]
}
