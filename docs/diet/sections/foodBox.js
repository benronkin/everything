import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createIcon } from '../../assets/partials/icon.js'
import { createSpan } from '../../assets/partials/span.js'
import { createIncrementer } from './incrementer.js'
import { createFoodMacros } from './foodMacros.js'

const css = `
.foodbox-wrapper {
  display: flex;
  justify-content: space-between;
}
.foodbox-wrapper:not(:last-child) {
  margin-bottom: 20px;
  padding-bottom: 30px;
  border-bottom: 1px solid var(--gray2);
}
.left-food-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.right-food-box {
  display: flex;
  justify-content: space-between;
  padding-top: 20px;
}
.right-food-box {
  display: flex;
  align-items: center;
  gap: 10px;
}
.incrementer-caption-wrapper {
  display: flex;
  gap: 10px;
  align-items: center;
}
`

/**
 *
 */
export function createFoodBox(obj) {
  injectStyle(css)

  const el = createDiv({
    id: obj.id,
    className: 'foodbox-wrapper'
  })

  build(el, obj)
  react(el)

  return el
}

/**
 *
 */
function build(el, obj) {
  const unitMap = new Map([
    ['cups', 'cup'],
    ['tablespoons', 'Tbsp'],
    ['teaspoons', 'tsp'],
    ['ounces', 'oz'],
    ['grams', 'g'],
    ['pieces', 'pcs']
  ])

  const leftWrapper = createDiv({ className: 'left-food-box' })
  el.appendChild(leftWrapper)

  const leftBottomWrapper = createDiv({ className: 'left-bottom-food-box' })
  leftWrapper.appendChild(createSpan({ html: obj.title }))
  leftWrapper.appendChild(leftBottomWrapper)

  const incrementerCaptionWrapper = leftBottomWrapper.appendChild(
    createDiv({ className: 'incrementer-caption-wrapper' })
  )

  incrementerCaptionWrapper.appendChild(
    createIncrementer({
      value: obj.consumedQuantity,
      increment: obj.increment,
      parentId: el.id
    })
  )
  incrementerCaptionWrapper.appendChild(
    createSpan({ html: unitMap.get(obj.base_unit) })
  )

  const rightWrapper = createDiv({ className: 'right-food-box' })
  el.appendChild(rightWrapper)

  rightWrapper.appendChild(createFoodMacros({ id: el.id }))
  const closeIcon = rightWrapper.appendChild(
    createIcon({ classes: { primary: 'fa-close smaller' } })
  )
  closeIcon.addEventListener('click', () => {
    state.set('food-box-close-click', { id: el.id })
  })
}

/**
 *
 */
function react(el) {}
