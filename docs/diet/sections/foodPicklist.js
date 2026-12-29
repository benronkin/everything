import { state } from '../../assets/js/state.js'
import { injectStyle } from '../../assets/js/ui.js'
import { createDiv } from '../../assets/partials/div.js'
import { createRadioGroup } from '../../assets/partials/radioGroup.js'
import { createSearchBox } from '../../assets/partials/searchbox.js'
import { createFoodOption } from './foodOption.js'
import { createDishOption } from './dishOption.js'
// import { createDishOptionExpandable } from './dishOptionExpandable.js'

const css = `
.foods-dishes-group {
  justify-content: center; 
}
.foods-dishes-group button {
  flex: 0;
}
`

/**
 *
 */
export function createFoodPicklist(el) {
  injectStyle(css)

  build(el)
  react(el)
  listen(el)

  return el
}

/**
 *
 */
function build(el) {
  el.innerHTML = ''

  const foodListWrapper = el.appendChild(createDiv({ id: 'food-list-wrapper' }))

  foodListWrapper.appendChild(
    createRadioGroup({
      className: 'foods-dishes-group',
      buttons: [
        { id: 'foods-radio', html: 'FOODS', className: 'active' },
        { id: 'dishes-radio', html: 'DISHES' }
      ]
    })
  )

  foodListWrapper.appendChild(
    createSearchBox({
      id: 'search-foods-input',
      placeholder: 'Search food catalog',
      className: 'mt-30 mb-30'
    })
  )

  const foodOptionsWrapper = el.appendChild(
    createDiv({ id: 'food-options-wrapper' })
  )

  for (const food of state.get('foods')) {
    foodOptionsWrapper.appendChild(createFoodOption(food))
  }
}

/**
 *
 */
function react(el) {
  state.on('button-click:foods-radio', 'foodPicklist', ({ id }) => {
    if (document.getElementById(id).classList.contains('active')) return

    document.getElementById('search-foods-input').placeholder =
      'Search food catalog'
    const optionsWrapper = document.getElementById('food-options-wrapper')
    optionsWrapper.innerHTML = ''
    for (const food of state.get('foods')) {
      optionsWrapper.appendChild(createFoodOption(food))
    }
  })

  state.on('button-click:dishes-radio', 'foodPicklist', ({ id }) => {
    if (document.getElementById(id).classList.contains('active')) return
    document.getElementById('search-foods-input').placeholder =
      'Search dish list'

    const optionsWrapper = document.getElementById('food-options-wrapper')
    optionsWrapper.innerHTML = ''
    for (const dish of state.get('dishes')) {
      optionsWrapper.appendChild(createDishOption(dish))
    }
  })
}

/**
 *
 */
function listen(el) {
  el.querySelector('#search-foods-input').addEventListener(
    'input',
    handleFoodSearch
  )
}

/**
 *
 */
function handleFoodSearch(e) {
  const query = e.target.value.trim().toLowerCase()

  const options = document.querySelectorAll('.food-option-wrapper')

  for (const option of options) {
    const title = option.querySelector('.option-title').textContent
    option.classList.toggle('hidden', !title.toLowerCase().includes(query))
  }
}
