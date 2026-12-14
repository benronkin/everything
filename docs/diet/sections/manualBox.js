import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createIcon } from '../../assets/partials/icon.js'
import { createSpanGroup } from '../../assets/partials/spanGroup.js'
import { createFoodMacros } from './foodMacros.js'

const css = `
#manual-box-wrapper {
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  transition: color 0.3s ease-in-out;
}
#manual-box-wrapper:hover {
  color: var(--purple3);
}
#manual-box-wrapper i,
#manual-box-wrapper .span-group span {
  transition: none;
}
.left-manual-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.right-manual-box {
  display: flex;
  justify-content: space-between;
  padding-top: 20px;
}
.right-manual-box {
  display: flex;
  align-items: center;
  gap: 10px;
}
`

/**
 *
 */
export function createManualBox(data) {
  injectStyle(css)

  const el = createDiv({
    id: 'manual-box-wrapper'
  })

  build(el, data)
  react(el)
  listen(el, data)

  return el
}

/**
 *
 */
function build(el, data) {
  const leftWrapper = createDiv({
    html: createSpanGroup({
      classes: { icon: 'fa-calculator', group: 'mt-30' },
      html: 'Manual nutrition'
    }),

    className: 'left-manual-box'
  })
  el.appendChild(leftWrapper)

  const rightWrapper = createDiv({ className: 'right-manual-box' })
  el.appendChild(rightWrapper)

  rightWrapper.appendChild(createFoodMacros(data))
  rightWrapper.appendChild(
    createIcon({ classes: { primary: 'fa-chevron-right smaller' } })
  )
}

/**
 *
 */
function react(el) {}

/**
 *
 */
function listen(el, data) {
  el.addEventListener('click', (e) => handlleManualBoxClick(e, data))
  el.querySelector('.fa-chevron-right').addEventListener('click', (e) =>
    handlleManualBoxClick(e, data)
  )
  el.querySelector('.fa-calculator').addEventListener('click', () =>
    handlleManualBoxClick(e, data)
  )
}

/**
 *
 */
function handlleManualBoxClick(e, data) {
  e.stopPropagation()
  data.mode = 'manual'
  state.set('manual-box-click', data)
}
