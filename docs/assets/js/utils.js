/**
 *
 */
export function debounce(cb, delay) {
  let timeoutID

  return (...args) => {
    if (timeoutID) clearTimeout(timeoutID)

    timeoutID = setTimeout(() => cb(...args), delay)
  }
}

/**
 *
 */
export function getTodayString() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const date = `${year}-${month}-${day}`
  return date
}
