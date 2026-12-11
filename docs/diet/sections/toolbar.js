import { state } from '../../assets/js/state.js'
import { isMobile, injectStyle } from '../../assets/js/ui.js'
import { createToolbar } from '../../assets/composites/toolbar.js'
import { createIcon } from '../../assets/partials/icon.js'
import { createSpan } from '../../assets/partials/span.js'
import { floatingMenu } from '../../assets/partials/floatingMenu.js'
import { setMessage } from '../../assets/js/ui.js'

const css = `
.floating-menu {
  left: 20px !important;
  top: 150px !important;
  background-color: var(--purple2) !important;
  color: var(--gray6) !important;
  width: 300px;
  }
.floating-menu-option {
  border: 1px solid var(--purple3) !important;
  padding: 15px 10px !important;
}
.floating-menu-option:not(:first-child) {
  border-top: 3px solid var(--purple3);
}
`

export function toolbar() {
  injectStyle(css)

  const controls = getControls()

  let children

  if (isMobile()) {
    children = controls.filter((c) => c.skipMenu).map((c) => createIcon(c))
  } else {
    children = controls.filter((c) => !c.mobileOnly).map((c) => createIcon(c))
  }

  const el = createToolbar({
    className: 'container',
    children
  })

  react(el)

  return el
}

function react(el) {
  state.on('app-mode', 'toolbar', (mode) => {
    const isLeftPanel = mode === 'left-panel'
    el.querySelector('#toggle-toolbar-floating-menu')?.classList.toggle(
      'hidden',
      isLeftPanel
    )
  })

  state.on('icon-click:toggle-toolbar-floating-menu', 'Journal toolbar', () => {
    floatingMenu({
      id: 'toolbar-floating-menu',
      className: 'floating-menu',
      options: getControls()
        .filter((c) => !c.skipMenu)
        .map((c) => {
          const icon = document.createElement('i')
          icon.className = `fa-solid fa-fw ${c.classes.primary}`
          return {
            id: c.id,
            html: [icon, createSpan({ html: c.title })]
          }
        }),
      toggleId: 'toggle-toolbar-floating-menu'
    })
    document.querySelectorAll('.floating-menu-option').forEach((o) =>
      o.addEventListener('click', () => {
        document.querySelector('.floating-menu').innerHTML = ''

        const stateText = `icon-click:${o.id}`
        state.set(stateText, {
          id: o.id,
          className: o.querySelector('i').className
        })
      })
    )
  })
}

/**
 *
 */
function getControls() {
  return [
    {
      id: 'add-food',
      classes: { primary: 'fa-plus', other: ['primary'] },
      title: 'Open options',
      skipMenu: true,
      mobileOnly: true
    }
    // {
    //   id: 'toggle-toolbar-floating-menu',
    //   classes: { primary: 'fa-bars', other: ['primary'] },
    //   title: 'Open options',
    //   skipMenu: true,
    //   mobileOnly: true
    // }
  ]
}
