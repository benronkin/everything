import { injectStyle } from '../../assets/js/ui.js'
import { createHeader } from '../../assets/partials/header.js'
import { createDiv } from '../../assets/partials/div.js'
import { createImage } from '../../assets/partials/image.js'
import { createInputGroup } from '../../assets/partials/inputGroup.js'
import { createTextarea } from '../../assets/partials/textarea.js'
import { state } from '../../assets/js/state.js'

const css = `
#avatar-wrapper {
  margin-top: 20px;
}
#avatar-wrapper img {
  width: 75px;
  height: 75px;
}
`

export function profile() {
  injectStyle(css)

  const el = createDiv({ id: 'profile-wrapper' })

  build(el)
  react(el)

  return el
}

function build(el) {
  el.appendChild(
    createHeader({
      className: 'mb-30',
      html: 'Profile',
      type: 'h3'
    })
  )

  el.appendChild(
    createHeader({ html: 'First name', type: 'h4', className: 'mt-40 mb-20' })
  )

  el.appendChild(
    createInputGroup({
      name: 'first_name',
      classes: { icon: 'fa-user', input: 'field' },
      placeholder: 'Enter name'
    })
  )

  el.appendChild(
    createHeader({ html: 'Avatar', type: 'h4', className: 'mt-40 mb-20' })
  )

  el.appendChild(
    createInputGroup({
      name: 'avatar',
      classes: { group: 'mt-10', icon: 'fa-image', input: 'field' },
      placeholder: 'Avatar URL'
    })
  )

  el.appendChild(
    createDiv({
      html: 'Upload an image to Dropbox and click Share. Paste the resulting URL in the field above and change the dl=0 parameter at the end of the URL to raw=1',
      className: 'hidden mt-10 c-gray3',
      id: 'avatar-tip'
    })
  )

  el.appendChild(
    createDiv({
      id: 'avatar-wrapper'
    })
  )

  el.appendChild(
    createHeader({ html: 'Bookmarks', type: 'h4', className: 'mt-30 mb-20' })
  )

  el.appendChild(
    createTextarea({
      name: 'bookmarks',
      id: 'bookmarks',
      className: 'w-100',
      placeholder: 'Add bookmarks...'
    })
  )

  requestAnimationFrame(() => {
    const user = state.get('user')
    user && populateUser(user)
  })
}

function react() {
  state.on('field-changed', 'profile', handleFieldChanged)
}

/**
 *
 */
function populateUser(user) {
  insertImage(user.avatar)

  document.querySelector('[name="first_name"]').value =
    user.first_name || 'nope'

  document.querySelector('[name="avatar"]').value = user.avatar || ''

  document.querySelector('[name="bookmarks"]').setValue(user.bookmarks || '')
}

/**
 *
 */
async function handleFieldChanged(el) {
  el.name === 'avatar' && insertImage(el.value)
}

/**
 *
 */
function insertImage(url) {
  const avatarWrapperEl = document.querySelector('#avatar-wrapper')
  avatarWrapperEl.innerHTML = ''

  if (!url.length) {
    document.getElementById('avatar-tip').classList.remove('hidden')
    return
  }

  document.getElementById('avatar-tip').classList.add('hidden')
  const imgEl = createImage({ src: url })
  avatarWrapperEl.insertHtml(imgEl)
}
