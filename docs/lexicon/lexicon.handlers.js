import { setMessage } from '../assets/js/ui.js'
import { state } from '../assets/js/state.js'
import {
  aiEntry,
  searchEntries,
  createEntry,
  deleteEntry,
  deleteSense,
  pageEntries,
  updateEntry,
  updateEntries
} from './lexicon.api.js'
import { updateUserPrefs } from '../users/users.api.js'

export async function handleSearch() {
  const search = document.querySelector('[name="search-lexicon"]')

  const q = search.value.trim().toLowerCase()

  if (!q) {
    const { entries } = await pageEntries()

    entries.forEach((e) => {
      e.senses = JSON.parse(e.senses)
    })
    state.set('main-documents', entries)
    state.set('active-doc', null)
    state.set('app-mode', 'left-panel')
    return
  }

  let { entries, message } = await searchEntries(q)

  if (message) {
    setMessage(`Lexicon server error: ${message}`)
    return
  }

  entries.forEach((e) => {
    e.senses = JSON.parse(e.senses)
  })

  const exact = entries.filter((e) => e.title === q)

  state.set('main-documents', entries)

  state.set('lexicon-search', {
    q,
    exact
  })

  if (exact.length) {
    state.set('app-mode', 'main-panel')
    state.set('active-doc', exact[0].title)
  } else {
    state.set('app-mode', 'left-panel')
    const { newEntry, error } = await aiEntry({ title: q })
    if (error) {
      console.error(error)
      return
    }
    state.set('ai-entry', newEntry)
  }
}

export async function handleEntryAdd() {
  const newEntry = state.get('ai-entry') || {}
  const title = newEntry.term?.trim().toLowerCase() || state.get('active-doc')
  const id = `ev${crypto.randomUUID()}`
  const submitter = state.get('user').id

  const sense = {
    id,
    title,
    part_of_speech: newEntry.part_of_speech || '',
    partOfSpeech: newEntry.part_of_speech || '',
    definition: newEntry.definition || '',
    synonyms: newEntry.synonyms || '',
    example: newEntry.example || '',
    created_at: new Date().toISOString(),
    submitter
  }

  const { error } = await createEntry(sense)
  if (error) {
    setMessage(`Lexicon server error: ${error}`)
    return
  }

  sense.submitterName = state.get('user').first_name

  const docs = state.get('main-documents')
  let doc = docs.find((d) => d.title === title)
  if (doc) {
    doc.senses.push(sense)
  } else {
    delete sense.entry
    doc = {
      title,
      senses: [sense]
    }
    docs.unshift(doc)
  }

  state.set('main-documents', [...docs])
  state.set('active-doc', title) // reactivate mainPanel
  state.set('app-mode', 'main-panel') // if added from left-panel
}

export async function handleFieldChange(el) {
  if (el.closest('div')?.id === 'view-by') {
    updateViewBy(el.value)
    return
  }

  if (!el.closest('.lexicon-sense')) return // search inputbox or like that

  const title = state.get('active-doc')
  const id = el.closest('.lexicon-sense').id
  const sec = el.name
  const value = el.value

  if (section === 'title') document.title = value

  // 1. update main-documents
  const docs = state.get('main-documents')
  const idx1 = docs.findIndex((d) => d.title === title)
  const doc = docs[idx1]
  let section = sec === 'pos' ? 'partOfSpeech' : el.name
  const sense = doc.senses.find((s) => s.id === id)
  sense[section] = value

  state.set('main-documents', docs)

  section = sec === 'pos' ? 'part_of_speech' : el.name
  updateEntry({ id, section, value })
  setMessage('Saved', { type: 'quiet' })
}

export async function handleNameChange(e) {
  const elem = e.target
  const newTitle = elem.value.trim().toLowerCase()
  const oldTitle = state.get('active-doc')

  if (newTitle === oldTitle || !newTitle) return

  // 1. update main-documents
  const docs = state.get('main-documents')
  const idx1 = docs.findIndex((d) => d.title === oldTitle)
  const doc = docs[idx1]
  doc.title = newTitle
  state.set('main-documents', docs)

  // 2. update server
  try {
    const { error } = await updateEntries({ oldTitle, newTitle })
    if (error) {
      throw new Error(error)
    }
  } catch (error) {
    setMessage(error, { type: 'danger' })
  }
}

export async function handleEntryDelete() {
  const modalEl = document.querySelector('#modal-delete')
  modalEl.message('')

  const title = state.get('active-doc')
  const { error } = await deleteEntry(title)

  if (error) {
    modalEl.message(error)
    return
  }

  modalEl.close()

  const filteredDocs = state
    .get('main-documents')
    .filter((doc) => doc.title !== title)
  state.set('main-documents', filteredDocs)
  state.set('app-mode', 'left-panel')
}

/**
 *
 */
export async function handlePageEntries() {
  let page = state.get('lexicon-page')
  if (typeof page === 'undefined') page = 0
  page++

  const { entries, error } = await pageEntries(page)

  entries.forEach((e) => {
    e.senses = JSON.parse(e.senses)
  })

  if (error) {
    console.error(`Lexicon server error: ${error}`)
    return
  }

  state.set('lexicon-page', page)

  let entryDocs = entries
  if (page > 0) {
    entryDocs = [...state.get('main-documents'), ...entries]
  }
  state.set('main-documents', entryDocs)

  document.querySelector('#next-page').classList.remove('hidden')
  // .classList.toggle('hidden', entries.length < 5)
}

export async function handleSenseDelete() {
  const modalEl = document.querySelector('#modal-delete')
  modalEl.message('')

  const { id } = state.get('modal-delete-payload')
  const { error } = await deleteSense(id)

  if (error) {
    modalEl.message(error)
    return
  }

  modalEl.close()

  const title = state.get('active-doc')
  const docs = state.get('main-documents')
  const doc = docs.find((d) => d.title === title)
  doc.senses = doc.senses.filter((s) => s.id !== id)

  state.set('main-documents', docs)
  state.set('active-doc', title) // reactivate mainPanel
}

async function updateViewBy(value) {
  await updateUserPrefs({ lexiconViewBy: value })
  const { entries } = await fetchRecentEntries()
  entries.forEach((e) => {
    e.senses = JSON.parse(e.senses)
  })
  state.set('main-documents', entries)
}
