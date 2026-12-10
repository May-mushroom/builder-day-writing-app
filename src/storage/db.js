import { del, get, set, update } from 'idb-keyval'

const INDEX_KEY = 'doc-index'
const CURRENT_KEY = 'current-doc-id'
const docKey = (id) => `doc:${id}`

function newId() {
  return crypto.randomUUID()
}

function emptyDoc() {
  const now = Date.now()
  return {
    id: newId(),
    title: 'untitled',
    content: '',
    pinned: false,
    createdAt: now,
    updatedAt: now,
  }
}

async function addToIndex(id) {
  await update(INDEX_KEY, (ids) => [...(ids ?? []), id])
}

export async function listDocuments() {
  const ids = (await get(INDEX_KEY)) ?? []
  const docs = await Promise.all(ids.map((id) => get(docKey(id))))
  return docs
    .filter(Boolean)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .map(({ id, title, pinned, updatedAt }) => ({ id, title, pinned, updatedAt }))
}

export async function getDocument(id) {
  return get(docKey(id))
}

export async function saveDocument(doc) {
  const next = { ...doc, updatedAt: Date.now() }
  await set(docKey(next.id), next)
  return next
}

export async function createDocument() {
  const doc = emptyDoc()
  await set(docKey(doc.id), doc)
  await addToIndex(doc.id)
  await setCurrentDocId(doc.id)
  return doc
}

export async function setCurrentDocId(id) {
  await set(CURRENT_KEY, id)
}

export async function getCurrentDocId() {
  return get(CURRENT_KEY)
}

export async function deleteDocument(id) {
  await update(INDEX_KEY, (ids) => (ids ?? []).filter((existing) => existing !== id))
  await del(docKey(id))

  const currentId = await getCurrentDocId()
  if (currentId === id) await del(CURRENT_KEY)
}

export async function openDocument(id) {
  const doc = await getDocument(id)
  if (!doc) return null
  await setCurrentDocId(id)
  return doc
}

export async function loadCurrentDocument() {
  const currentId = await getCurrentDocId()
  if (currentId) {
    const doc = await getDocument(currentId)
    if (doc) return doc
  }

  const ids = (await get(INDEX_KEY)) ?? []
  if (ids.length > 0) {
    const doc = await getDocument(ids[0])
    if (doc) {
      await setCurrentDocId(doc.id)
      return doc
    }
  }

  return createDocument()
}
