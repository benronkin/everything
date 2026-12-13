import { injectStyle } from '../js/ui.js'
import { createDiv } from './div.js'
import { createIcon } from './icon.js'
import { createInput } from './input.js'

const css = `
.search-box-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid var(--gray3);
  border-radius: var(--border-radius);
  padding: 12px 16px;
} 
.search-box-wrapper i {
  color: var(--gray3);
}
.search-box-wrapper:focus-within {
  border-color: var(--purple3);
}
.search-box-wrapper:focus-within i{
  color: var(--purple3);
}
.search-box-wrapper input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font: inherit;
} 
`

export function createSearchBox({ className, id, placeholder, name }) {
  injectStyle(css)

  const el = createDiv({ className })
  el.classList.add('search-box-wrapper')

  el.appendChild(createIcon({ classes: { primary: 'fa-magnifying-glass' } }))
  el.appendChild(createInput({ id, name, placeholder, type: 'search' }))

  return el
}
