import { injectStyle } from '../../assets/js/ui.js'
import { createHeader } from '../../assets/partials/header.js'
import { createDiv } from '../../assets/partials/div.js'
import { createTextarea } from '../../assets/partials/textarea.js'
import { state } from '../../assets/js/state.js'
import { createInputWithLabel } from '../../assets/partials/inputWithLabel.js'

const css = `
.input-with-label-wrapper {
  display: flex;
  flex-direction: row !important;
  align-items: center;
  justify-content: space-between !important;
  max-width: 300px;
}
.input-with-label-wrapper input {
  width: 100px;
}
`

export function diet() {
  injectStyle(css)

  const el = createDiv({ id: 'diet-wrapper' })

  build(el)

  return el
}

function build(el) {
  el.appendChild(
    createHeader({
      className: 'mb-30',
      html: 'Diet',
      type: 'h3'
    })
  )

  el.appendChild(
    createInputWithLabel({
      label: 'Max calories (kCal)',
      name: 'calories',
      className: 'mb-30'
    })
  )

  el.appendChild(
    createInputWithLabel({
      label: 'Min protein (g)',
      name: 'protein',
      className: 'mb-30'
    })
  )

  el.appendChild(
    createInputWithLabel({
      label: 'Max fat (g)',
      name: 'fat',
      className: 'mb-30'
    })
  )

  el.appendChild(
    createInputWithLabel({
      label: 'Min fiber (g)',
      name: 'fiber'
    })
  )

  requestAnimationFrame(() => {
    const user = state.get('user')
    user && populatediet(user)
  })
}

/**
 *
 */
function populatediet(user) {
  const { calories, protein, fat, fiber } = JSON.parse(user.diet)
  document.querySelector('[name=calories]').value = calories || ''
  document.querySelector('[name=protein]').value = protein || ''
  document.querySelector('[name=fat]').value = fat || ''
  document.querySelector('[name=fiber]').value = fiber || ''
}
