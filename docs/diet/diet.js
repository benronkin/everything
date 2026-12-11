import { state } from '../assets/js/state.js'
import { nav } from './sections/nav.js'
import { toolbar } from './sections/toolbar.js'
import { createRightDrawer } from '../assets/partials/rightDrawer.js'
import { mainPanel } from './sections/mainPanel.js'
import { createDiv } from '../assets/partials/div.js'
import { createFooter } from '../assets/composites/footer.js'
import { handleTokenQueryParam } from '../assets/js/io.js'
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

    const [{ foods, diet }, { user }] = await Promise.all([
      fetchEntry(id),
      getMe()
    ])

    state.set('foods', foods)
    state.set('main-documents', [diet])
    state.set('app-mode', 'main-panel')
    state.set('active-doc', id)
    state.set('user', user)
    state.set('default-page', 'diet')

    window.state = state // avail to browser console

    setMessage()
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
  columnsWrapperEl.appendChild(mainPanel())
  columnsWrapperEl.appendChild(createRightDrawer())
  wrapperEl.appendChild(createFooter())
}

function react() {
  state.on('field-changed', 'diet', handleFieldChange)
}

async function handleFieldChange(el) {
  const section = el.name
  let value = el.value

  if (['file', 'password', 'caption'].includes(section)) {
    console.log('Ignoring non-field')
    return
  }

  const id = state.get('active-doc')
  const docs = [...state.get('main-documents')]
  const idx = docs.findIndex((d) => d.id === id)
  docs[idx][section] = value
  state.set('main-documents', docs)

  updateDiet({ id, section, value })
  setMessage('Saved', { type: 'quiet' })
}
