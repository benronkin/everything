import { state } from '../../assets/js/state.js'
import { injectStyle, setMessage } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createFoodBox } from './foodBox.js'
import { createHeader } from '../../assets/partials/header.js'
import { createInputGroup } from '../../assets/partials/inputGroup.js'
import { createManualBox } from './manualBox.js'
import { createTextareaWithLabel } from '../../assets/partials/textareaWithLabel.js'
import { macros } from './macros.js'
import { createSpan } from '../../assets/partials/span.js'
import { dangerZone } from './dangerZone.js'

const css = `
#main-panel {
  width: 100%;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
}
#main-panel.hidden {
  display: none;
}
#main-panel input.field,
#main-panel textarea.field {
  padding: 0;
  margin: 0;
  border-bottom: 1px dotted var(--gray1);
}
#main-panel #daily-header {
  display: flex;
  justify-content: space-between;
}
`

export function mainPanel() {
  injectStyle(css)

  const el = createDiv({ className: 'mt-20' })

  build(el)
  react(el)

  el.id = 'main-panel'
  el.dataset.id = 'main-panel'

  return el
}

function build(el) {
  // hide empty elements
  el.classList.add('hidden')
  setMessage('Fetching diet entry...')

  el.appendChild(macros())

  el.appendChild(
    createInputGroup({
      id: 'diet-date',
      type: 'date',
      classes: { icon: 'fa-calendar', group: 'mt-30 mb-30' }
    })
  )

  el.appendChild(
    createDiv({
      id: 'daily-header',
      className: 'mb-20',
      html: [
        createSpan({ html: 'FOOD / QUANTITY' }),
        createSpan({ html: 'Kcal · P · F · Fib', className: 'smaller' })
      ]
    })
  )

  el.appendChild(createDiv({ id: 'food-boxes-wrapper' }))

  el.appendChild(dangerZone())

  el.appendChild(createHeader({ type: 'h5', html: 'Id', className: 'mt-20' }))

  el.appendChild(createSpan({ id: 'diet-id' }))
}

function react(el) {
  state.on('main-documents', 'mainPanel', (docs) => {
    const doc = docs[0]
    const foods = state.get('foods')

    el.querySelector('#diet-date').value = doc.date.split('T')[0]
    el.querySelector('#diet-id').insertHtml(doc.id)

    const foodBoxesWrapper = document.getElementById('food-boxes-wrapper')
    foodBoxesWrapper.innerHTML = ''
    for (const consumed of doc.foods) {
      const food = foods.find((f) => f.id === consumed.id)
      food.consumedQuantity = consumed.quantity
      foodBoxesWrapper.appendChild(createFoodBox(food))
    }

    if (doc.manual) {
      const manual =
        typeof doc.manual === 'string' ? JSON.parse(doc.manual) : doc.manual
      if (Object.values(manual).some((value) => Number(value) !== 0)) {
        foodBoxesWrapper.appendChild(createManualBox(manual))
      }
    }

    foodBoxesWrapper.appendChild(
      createTextareaWithLabel({
        id: 'textarea-note',
        label: 'Note',
        placeholder: 'Provide diet info...',
        className: 'mt-30',
        value: doc.note || ''
      })
    )

    // show filled elements
    el.classList.remove('hidden')
    const urlParams = new URLSearchParams(window.location.search)
    if (!urlParams.get('message')) {
      console.debug('Clearing setMessage on main-documents state')
      setMessage()
    }
  })
}
