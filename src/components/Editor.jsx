import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Link from '@tiptap/extension-link'
import { Dim } from '../editor/extensions/Dim'
import { Arrows } from '../editor/extensions/Arrows'

export function useWritingEditor({ content, onUpdate }) {
  return useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: 'Start writing…' }),
      Link.configure({ openOnClick: false }),
      Dim,
      Arrows,
    ],
    content,
    onUpdate: ({ editor }) => onUpdate(editor.getHTML()),
    editorProps: {
      attributes: { class: 'writing-surface' },
    },
  })
}

export default function Editor({ editor }) {
  return <EditorContent editor={editor} />
}
