import { state } from '../assets/js/state.js'
import { nav } from './sections/nav.js'
import { createRightDrawer } from '../assets/partials/rightDrawer.js'
import { leftPanel } from './sections/leftPanel.js'
import { mainPanel } from './sections/mainPanel.js'
import { toolbar } from './sections/toolbar.js'
import { bookmarks } from './sections/bookmarks.js'
import { diet } from './sections/diet.js'
import { profile } from './sections/profile.js'
import { createDiv } from '../assets/partials/div.js'
import { createFooter } from '../assets/composites/footer.js'
import { handleTokenQueryParam } from '../assets/js/io.js'
import { createAvatar, updateUserField } from '../users/users.api.js'
import { setMessage } from '../assets/js/ui.js'
import { getMe } from '../users/users.api.js'

document.addEventListener('DOMContentLoaded', async () => {
  try {
    build()

    handleTokenQueryParam()

    const token = localStorage.getItem('authToken')
    if (!token) {
      throw new Error('Token not found locally')
    }

    react()
    const [{ user }] = await Promise.all([getMe()])

    state.set('user', user)
    state.set('app-mode', 'left-panel')
    state.set('default-page', 'settings')
    window.state = state // avail to browser console
  } catch (error) {
    setMessage(error.message, { type: 'danger' })
    console.trace(error)
  }
})

/**
 *
 */
async function build() {
  document.title = 'Settings | Everything App'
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
  columnsWrapperEl.appendChild(mainPanel())
  columnsWrapperEl.appendChild(createRightDrawer())

  wrapperEl.appendChild(createFooter())
}

/**
 *
 */
function react() {
  state.on('item-click', 'settings', (id) => {
    let html

    switch (id) {
      case 'main-item-profile':
        html = profile()
        break
      case 'main-item-bookmarks':
        html = bookmarks()
        break
      case 'main-item-diet':
        html = diet()
        break
    }
    state.set('app-mode', 'main-panel')
    document.getElementById('settings-wrapper').insertHtml(html)
    return
  })

  state.on('profile-avatar', 'settings', async (file) => {
    try {
      const formData = new FormData()
      formData.set('file', file)

      const { data } = await createAvatar(formData)

      const user = state.get('user')
      user.avatar = data?.url
      state.set('user', user)
    } catch (error) {
      console.error(error)
    }
  })

  state.on('field-changed', 'settings', (el) => {
    let field = el.name
    let value = el.value

    if (['calories', 'protein', 'fat', 'fiber'].includes(field)) {
      field = 'diet'
      const obj = {
        calories: document.querySelector('[name=calories]').value,
        protein: document.querySelector('[name=protein]').value,
        fat: document.querySelector('[name=fat]').value,
        fiber: document.querySelector('[name=fiber]').value
      }
      value = JSON.stringify(obj)
    }
    switch (field) {
      default:
        updateUserField({ field, value })
    }

    setMessage('Saved', { type: 'quiet' })
  })
}
