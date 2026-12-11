import { useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Link from '@tiptap/extension-link'
import { Dim } from '../editor/extensions/Dim'
import { Arrows } from '../editor/extensions/Arrows'
import FakeCaret from './FakeCaret'

export function useWritingEditor({ content, editable = true, onUpdate }) {
  return useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: 'Start writing…' }),
      Link.configure({ openOnClick: false }),
      Dim,
      Arrows,
    ],
    content,
    editable,
    onUpdate: ({ editor }) => onUpdate(editor.getHTML()),
    editorProps: {
      attributes: { class: 'writing-surface' },
    },
  })
}

export default function Editor({ editor }) {
  const containerRef = useRef(null)

  return (
    <div className="editor-wrapper" ref={containerRef}>
      <EditorContent editor={editor} />
      <FakeCaret editor={editor} containerRef={containerRef} />
    </div>
  )
}
