import { state } from '../assets/js/state.js'
import { getTodayString } from '../assets/js/utils.js'
import { nav } from './sections/nav.js'
import { toolbar } from './sections/toolbar.js'
import { createRightDrawer } from '../assets/partials/rightDrawer.js'
import { mainPanel } from './sections/mainPanel.js'
import { createDiv } from '../assets/partials/div.js'
import { createFoodMainEntry } from './sections/foodMainEntry.js'
import { createFooter } from '../assets/composites/footer.js'
import { handleTokenQueryParam } from '../assets/js/io.js'
import { handlRightDrawerState } from '../assets/js/ui.js'
import { getMe } from '../users/users.api.js'
import { setMessage } from '../assets/js/ui.js'
import { fetchEntry, updateDiet } from './diet.api.js'

document.addEventListener('DOMContentLoaded', async () => {
  try {
    setMessage('Loading...')

    build()

    handleTokenQueryParam()

    const token = localStorage.getItem('authToken')
    if (!token) {
      throw new Error('Token not found locally')
    }

    react()

    const urlParams = new URLSearchParams(window.location.search)
    const id = urlParams.get('id')
    let date = urlParams.get('date')
    if (date === 'today') {
      date = getTodayString()
    }

    let [{ foods, diet, dishes }, { user }] = await Promise.all([
      fetchEntry({ id, date }),
      getMe()
    ])

    if (!diet) {
      window.location = './index.html?message=Diet+not+created'
      return
    }

    diet.foods = JSON.parse(diet.foods)

    if (diet.foods.length) {
      diet.foods.sort((a, b) => {
        const aTitle = foods.find((f) => f.id === a.id).title
        const bTitle = foods.find((f) => f.id === b.id).title
        return aTitle.localeCompare(bTitle)
      })
    }

    diet.manual = JSON.parse(diet.manual)

    dishes = dishes.map((dish) => {
      try {
        dish.foods = JSON.parse(dish.foods)
        return dish
      } catch (error) {
        console.log(`Malformed dish foods JSON string:`)
        console.log(dish.foods)
        console.log(error)
      }
    })

    if (user.diet.length) {
      user.diet = JSON.parse(user.diet)
    } else {
      user.diet = {}
    }

    state.set('dishes', dishes)

    state.set(
      'foods',
      foods.sort((a, b) => a.title.localeCompare(b.title))
    )
    state.set('user', user) // before main-docs for macros to color
    state.set('main-documents', [diet])
    state.set('app-mode', 'main-panel')
    state.set('active-doc', id)
    state.set('default-page', 'diet')

    window.state = state // avail to browser console

    // document.getElementById('add-food').click()
    // document.getElementById('dishes-radio').click()
    // document.querySelector('.fa-chevron-down').click()

    setMessage()
  } catch (error) {
    setMessage(error.message, { type: 'danger' })
    console.trace(error)
  }
})

/**
 *
 */
async function build() {
  document.title = 'Diet | Everything App'
  const body = document.body
  body.classList.add('dark-mode')

  const wrapperEl = createDiv({ className: 'wrapper' })
  body.prepend(wrapperEl)
  wrapperEl.appendChild(nav())
  wrapperEl.appendChild(toolbar())

  const columnsWrapperEl = createDiv({
    className: 'columns-wrapper'
  })
  wrapperEl.appendChild(columnsWrapperEl)
  columnsWrapperEl.appendChild(mainPanel())
  columnsWrapperEl.appendChild(createRightDrawer())
  wrapperEl.appendChild(createFooter())
}

/**
 *
 */
function react() {
  // for dev mainly
  state.on('app-mode', 'toolbar', (mode) => {
    if (mode === 'left-panel') return
    const urlParams = new URLSearchParams(window.location.search)
    const openDrawer = urlParams.get('drawer')
    if (openDrawer !== 'open') return
    handlRightDrawerState('food')
    if (state.get('right-drawer-use') === 'food') {
      createFoodMainEntry(document.getElementById('right-drawer'))
    }
  })

  state.on('icon-click:add-food', 'diet', () => {
    handlRightDrawerState('food')
    if (state.get('right-drawer-use') === 'food') {
      createFoodMainEntry(document.getElementById('right-drawer'))
    }
  })

  state.on('manual-box-click', 'diet', () => {
    handlRightDrawerState('food')
    if (state.get('right-drawer-use') === 'food') {
      createFoodMainEntry(document.getElementById('right-drawer'), {
        mode: 'manual'
      })
    }
  })

  state.on('add-food-click', 'diet', handleFoodOptionClick)

  state.on('add-dish-click', 'diet', handleDishOptionClick)

  state.on('incrementer-changed', 'diet', handleFoodIncrementer)

  state.on('food-box-close-click', 'diet', handleFoodBoxDelete)

  state.on('manual-changed', 'diet', handleManualChange)

  state.on('field-changed', 'diet', handleFieldChanged)

  state.on('icon-click:copy-diet', 'diet', handleCopyDiet)

  state.on('simulation-done', 'diet', () => {
    window.location.reload()
  })
}

/**
 *
 */
function isSimulationOff() {
  const simIcon = document.getElementById('simulate-diet')
  return !simIcon.classList.contains('active')
}

/**
 *
 */
function handleFoodOptionClick({ id, title, base_amount }) {
  const doc = state.get('main-documents')[0]
  const existingFood = doc.foods.find((f) => f.id === id)

  if (existingFood) {
    existingFood.quantity += base_amount
  } else {
    doc.foods.unshift({ id, title, quantity: base_amount })
  }

  state.set('main-documents', [doc])

  if (isSimulationOff()) {
    updateDiet({
      id: doc.id,
      section: 'foods',
      value: JSON.stringify(doc.foods)
    })
  }

  document.getElementById('search-foods-input').value = ''
  setMessage(`${title} added`)
}

/**
 *
 */
function handleDishOptionClick({ title, foods }) {
  const original = state.get('main-documents')[0]

  const doc = {
    ...original,
    foods: original.foods.map((food) => ({ ...food }))
  }

  for (let i = foods.length - 1; i >= 0; i--) {
    const { id, title, quantity } = foods[i]
    const existingFood = doc.foods.find((f) => f.id === id)

    if (existingFood) {
      existingFood.quantity += quantity
    } else {
      doc.foods.unshift({ id, title, quantity })
    }
  }

  state.set('main-documents', [doc])

  if (isSimulationOff()) {
    updateDiet({
      id: doc.id,
      section: 'foods',
      value: JSON.stringify(doc.foods)
    })
  }

  document.getElementById('search-foods-input').value = ''
  setMessage(`${title} added`)
}

/**
 *
 */
function handleFoodIncrementer({ parentId: id, value }) {
  const doc = state.get('main-documents')[0]
  const existingFood = doc.foods.find((f) => f.id === id)
  existingFood.quantity = value
  state.set('main-documents', [doc])

  if (isSimulationOff()) {
    updateDiet({
      id: doc.id,
      section: 'foods',
      value: JSON.stringify(doc.foods)
    })
  }
}

/**
 *
 */
function handleManualChange(manual) {
  const doc = state.get('main-documents')[0]
  doc.manual = manual
  state.set('main-documents', [doc])

  setMessage(`Manual entry updated`)

  if (isSimulationOff()) {
    updateDiet({ id: doc.id, section: 'manual', value: JSON.stringify(manual) })
  }
}

/**
 *
 */
function handleFoodBoxDelete({ id }) {
  const doc = state.get('main-documents')[0]
  doc.foods = doc.foods.filter((f) => f.id !== id)
  state.set('main-documents', [doc])

  if (isSimulationOff()) {
    updateDiet({
      id: doc.id,
      section: 'foods',
      value: JSON.stringify(doc.foods)
    })
  }
}

/**
 *
 */
function handleFieldChanged({ id, value }) {
  if (id !== 'textarea-note') return
  const doc = state.get('main-documents')[0]

  doc.note = value
  state.set('main-documents', [doc])
  setMessage(`Diet note updated`)

  updateDiet({ id: doc.id, section: 'note', value })
}

/**
 *
 */
function handleCopyDiet() {
  const doc = state.get('main-documents')[0]
  const foodsLookup = state.get('foods')

  const copy = doc.foods.map((df) => {
    const lf = foodsLookup.find((_) => _.id === df.id)
    const factor = df.quantity / lf.base_amount
    const doc = {
      title: lf.title,
      quantity: Number(df.quantity),
      base_unit: lf.base_unit,
      calories: Number((lf.calories * factor).toFixed(2)),
      protein: Number((lf.protein * factor).toFixed(2)),
      fat: Number((lf.fat * factor).toFixed(2)),
      fiber: Number((lf.fiber * factor).toFixed(2))
    }

    lf.note && (doc.note = lf.note)

    return doc
  })

  if (doc.manual && Object.values(doc.manual).some(Boolean)) {
    for (const k of Object.keys(doc.manual)) {
      doc.manual[k] = doc.manual[k] || 0
    }
    copy.push({
      title: 'Manual entry',
      ...doc.manual
    })
  }

  copy.push({ note: doc.note || 'No note was entered' })

  navigator.clipboard.writeText(JSON.stringify(copy)).catch((err) => {
    console.error('Clipboard write failed:', err)
  })
  setMessage('Diet copied')
}
