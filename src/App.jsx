import { useEffect, useRef, useState } from 'react'
import TopBar from './components/TopBar'
import Outline from './components/Outline'
import Editor, { useWritingEditor } from './components/Editor'
import BubbleToolbar from './components/BubbleToolbar'
import ScrollFade from './components/ScrollFade'
import { useOutline } from './editor/useOutline'
import { TOP_BAR_HEIGHT, useTopBarVisibility } from './editor/useTopBarVisibility'
import {
  createDocument,
  deleteDocument,
  listDocuments,
  loadCurrentDocument,
  openDocument,
  saveDocument,
} from './storage/db'
import './app.css'

function Workspace({ initialDoc, documents, onDocSaved, onNew, onOpen, onDelete, mode, onModeChange }) {
  const [doc, setDoc] = useState(initialDoc)
  const saveTimer = useRef(null)

  const editor = useWritingEditor({
    content: initialDoc.content,
    editable: mode === 'write',
    onUpdate: (html) => {
      setDoc((prev) => {
        const next = { ...prev, content: html }
        clearTimeout(saveTimer.current)
        saveTimer.current = setTimeout(() => saveDocument(next).then(onDocSaved), 400)
        return next
      })
    },
  })

  useEffect(() => {
    if (editor) editor.setEditable(mode === 'write')
  }, [editor, mode])

  const { headings, jumpTo } = useOutline(editor)
  const topBarVisible = useTopBarVisibility()

  const updateDoc = (patch) => {
    setDoc((prev) => {
      const next = { ...prev, ...patch }
      saveDocument(next).then(onDocSaved)
      return next
    })
  }

  return (
    <div className="app-shell">
      <TopBar
        title={doc.title}
        pinned={doc.pinned}
        onTitleChange={(title) => updateDoc({ title })}
        onTogglePin={() => updateDoc({ pinned: !doc.pinned })}
        onNew={() => {
          if (editor && editor.isEmpty) return
          onNew()
        }}
        documents={documents}
        currentId={doc.id}
        onOpen={onOpen}
        onDelete={onDelete}
        mode={mode}
        onToggleMode={onModeChange}
        visible={topBarVisible}
      />
      <Outline headings={headings} onJump={jumpTo} />
      <ScrollFade topOffset={topBarVisible ? TOP_BAR_HEIGHT : 0} />
      <main className="writing-area">
        <Editor editor={editor} />
        {mode === 'write' && <BubbleToolbar editor={editor} />}
      </main>
    </div>
  )
}

function App() {
  const [doc, setDoc] = useState(null)
  const [documents, setDocuments] = useState([])
  const [mode, setMode] = useState('write')

  const refreshList = () => listDocuments().then(setDocuments)

  useEffect(() => {
    loadCurrentDocument().then((d) => {
      setDoc(d)
      refreshList()
    })
  }, [])

  if (!doc) return null

  return (
    <Workspace
      key={doc.id}
      initialDoc={doc}
      documents={documents}
      onDocSaved={refreshList}
      mode={mode}
      onModeChange={setMode}
      onNew={() => {
        createDocument().then((fresh) => {
          setDoc(fresh)
          refreshList()
        })
      }}
      onOpen={(id) => {
        if (id === doc.id) return
        openDocument(id).then((opened) => {
          if (opened) setDoc(opened)
        })
      }}
      onDelete={(id) => {
        deleteDocument(id).then(async () => {
          if (id !== doc.id) {
            refreshList()
            return
          }
          const remaining = await listDocuments()
          const next = remaining.length > 0 ? await openDocument(remaining[0].id) : await createDocument()
          setDoc(next)
          refreshList()
        })
      }}
    />
  )
}

export default App
