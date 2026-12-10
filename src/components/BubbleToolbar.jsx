import { BubbleMenu } from '@tiptap/react/menus'
import { Bold, Italic, Strikethrough, Link2, Minus } from 'lucide-react'

export default function BubbleToolbar({ editor }) {
  if (!editor) return null

  return (
    <BubbleMenu
      editor={editor}
      options={{ placement: 'top' }}
      shouldShow={({ state }) => !state.selection.empty}
    >
      <div className="bubble-toolbar">
        <button
          className="bubble-item"
          data-active={editor.isActive('heading', { level: 1 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        >
          H1
        </button>
        <button
          className="bubble-item"
          data-active={editor.isActive('heading', { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          H2
        </button>
        <span className="bubble-divider" />
        <button
          className="bubble-item"
          data-active={editor.isActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold size={14} />
        </button>
        <button
          className="bubble-item"
          data-active={editor.isActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic size={14} />
        </button>
        <button
          className="bubble-item"
          data-active={editor.isActive('strike')}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough size={14} />
        </button>
        <button
          className="bubble-item"
          data-active={editor.isActive('dim')}
          onClick={() => editor.chain().focus().toggleDim().run()}
        >
          <Minus size={14} />
        </button>
        <button
          className="bubble-item"
          data-active={editor.isActive('link')}
          onClick={() => {
            const url = window.prompt('URL')
            if (url) editor.chain().focus().setLink({ href: url }).run()
          }}
        >
          <Link2 size={14} />
        </button>
      </div>
    </BubbleMenu>
  )
}
