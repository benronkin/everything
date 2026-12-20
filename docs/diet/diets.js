import { state } from '../assets/js/state.js'
import { getTodayString } from '../assets/js/utils.js'
import { nav } from './sections/nav.js'
import { toolbar } from './sections/toolbar.js'
import { createRightDrawer } from '../assets/partials/rightDrawer.js'
import { leftPanel } from './sections/leftPanel.js'
import { createDiv } from '../assets/partials/div.js'
import { createFooter } from '../assets/composites/footer.js'
import { handleTokenQueryParam } from '../assets/js/io.js'
import { getMe } from '../users/users.api.js'
import { setMessage } from '../assets/js/ui.js'
import { createDiet, getDiet5Days } from './diet.api.js'

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const urlParams = new URLSearchParams(window.location.search)
    const messageParam = urlParams.get('message')
    const message = messageParam || 'Loading...'
    setMessage(message)

    build()

    handleTokenQueryParam()

    const token = localStorage.getItem('authToken')
    if (!token) {
      throw new Error('Token not found locally')
    }

    react()

    const today = getTodayString() // ensure server uses client's timezone

    let [{ foods, diet }, { user }] = await Promise.all([
      getDiet5Days(today),
      getMe()
    ])

    diet = diet.map((d) => {
      d.foods = JSON.parse(d.foods)
      d.manual = JSON.parse(d.manual)
      return d
    })

    if (user.diet.length) {
      user.diet = JSON.parse(user.diet)
    } else {
      user.diet = {}
    }

    state.set('foods', foods)
    state.set('user', user) // before main-docs for macros to color
    state.set('main-documents', diet)
    state.set('app-mode', 'left-panel')
    state.set('default-page', 'journal')

    if (messageParam) {
      const url = new URL(window.location)
      url.searchParams.delete('message')
      window.history.replaceState({}, '', url)
    } else {
      setMessage()
    }

    window.state = state // avail to browser console
  } catch (error) {
    setMessage(error.message, { type: 'danger' })
    console.trace(error)
  }
})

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
  columnsWrapperEl.appendChild(leftPanel())
  columnsWrapperEl.appendChild(createRightDrawer())

  wrapperEl.appendChild(createFooter())
}

function react() {
  state.on('icon-click:add-diet', 'diets', reactCreateDiet)
}

/**
 *
 */
async function reactCreateDiet({ id: btnId }) {
  const addBtn = document.getElementById(btnId)
  addBtn.disabled = true

  setMessage('Creating a new diet entry...')

  const date = getTodayString() // ensure server uses client's timezone
  const { item, error } = await createDiet(date)

  if (error) {
    console.error(`Diet server error: ${error}`)
    return
  }

  window.location.href = `./diet.html?id=${item.id}`
}
