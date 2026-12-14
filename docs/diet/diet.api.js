import { state } from '../assets/js/state.js'
import { getWebApp, postWebAppJson } from '../assets/js/io.js'

const url = `${state.const('APP_URL')}/diet`

/**
 *
 */
export async function createDiet() {
  const resp = await getWebApp(`${url}/create`)
  const { data } = resp
  return { id: data.id }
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
export async function fetchEntry(id) {
  const resp = await getWebApp(`${url}/read-one?id=${id}`)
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
export async function updateDiet({ id, field, value }) {
  const resp = postWebAppJson(`${url}/update`, {
    id,
    field,
    value
  })
  return resp
}
