import { state } from '../assets/js/state.js'
import { getWebApp, postWebAppJson } from '../assets/js/io.js'

const url = `${state.const('APP_URL')}/diet`

/**
 *
 */
export async function createDiet(date) {
  const resp = await getWebApp(`${url}/create?date=${date}`)
  return resp
}

/**
 *
 */
export async function deleteEntry(id) {
  const resp = await getWebApp(`${url}/delete?id=${id}`)
  return resp
}

/**
 *
 */
export async function fetchEntry({ id, date }) {
  const param = id ? `id=${id}` : `date=${date}`
  const resp = await getWebApp(`${url}/read-one?${param}`)
  return resp
}

/**
 *
 */
export async function getDiet() {
  const resp = await getWebApp(`${url}/read`)
  return resp
}

/**
 *
 */
export async function getDiet5Days(today) {
  if (!today) {
    throw new Error(`getDiet5Days requires today's date`)
  }
  const resp = await getWebApp(`${url}/read-five?today=${today}`)
  return resp
}

/**
 *
 */
export async function updateDiet({ id, section, value }) {
  const resp = postWebAppJson(`${url}/update`, {
    id,
    section,
    value
  })
  return resp
}
