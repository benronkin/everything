import { state } from '../../assets/js/state.js'
import { isMobile, injectStyle } from '../../assets/js/ui.js'
import { createToolbar } from '../../assets/composites/toolbar.js'
import { createIcon } from '../../assets/partials/icon.js'

const css = `
#simulate-diet.active {
  background-color: var(--gray6);
  color: var(--purple3);
}
.bg-while-sim {
  background-color: var(--gray2);
}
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
    el.querySelector('#simulate-diet').classList.toggle(
      'hidden',
      mode === 'left-panel'
    )
  })

  state.on('icon-click:simulate-diet', 'toolbar', () => {
    const simIcon = el.querySelector('#simulate-diet')
    simIcon.classList.toggle('active')

    const simActive = simIcon.classList.contains('active')
    el.querySelector('#copy-diet').classList.toggle('disabled', simActive)

    document
      .querySelector('body')
      .classList.toggle('bg-while-sim', simIcon.classList.contains('active'))

    if (!simActive) {
      state.set('simulation-done')
    }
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
    },
    {
      id: 'simulate-diet',
      classes: { primary: 'fa-calculator', other: ['primary'] },
      title: 'Simulate diet',
      skipMenu: true,
      mobileOnly: false
    }
  ]
}
