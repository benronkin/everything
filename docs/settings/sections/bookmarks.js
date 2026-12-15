import { injectStyle } from '../../assets/js/ui.js'
import { createHeader } from '../../assets/partials/header.js'
import { createDiv } from '../../assets/partials/div.js'
import { createTextarea } from '../../assets/partials/textarea.js'
import { state } from '../../assets/js/state.js'

const css = `
`

export function bookmarks() {
  injectStyle(css)

  const el = createDiv({ id: 'bookmarks-wrapper' })

  build(el)

  return el
}

function build(el) {
  el.appendChild(
    createHeader({
      className: 'mb-30',
      html: 'Bookmarks',
      type: 'h3'
    })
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
    user && populateBookmarks(user)
  })
}

/**
 *
 */
function populateBookmarks(user) {
  document.querySelector('[name="bookmarks"]').setValue(user.bookmarks || '')
}
