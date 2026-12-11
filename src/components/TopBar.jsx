import { useState } from 'react'
import { FilePlus, ChevronDown, Star, Pencil, Eye } from 'lucide-react'
import FileMenu from './FileMenu'

export default function TopBar({
  title,
  pinned,
  onTitleChange,
  onNew,
  onTogglePin,
  documents,
  currentId,
  onOpen,
  onDelete,
  mode,
  onToggleMode,
  visible,
}) {
  const [editingTitle, setEditingTitle] = useState(false)

  return (
    <div className={`top-bar ${visible ? 'top-bar-visible' : ''}`}>
      <button className="icon-button" title="New file" onClick={onNew}>
        <FilePlus size={18} />
      </button>
      <FileMenu documents={documents} currentId={currentId} onOpen={onOpen} onDelete={onDelete} />
      <ChevronDown size={14} className="top-bar-caret" />
      <span className="top-bar-divider" />
      {editingTitle ? (
        <input
          className="title-input"
          autoFocus
          defaultValue={title}
          onBlur={(e) => {
            onTitleChange(e.target.value || 'untitled')
            setEditingTitle(false)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.currentTarget.blur()
          }}
        />
      ) : (
        <span className="title-text" onClick={() => setEditingTitle(true)}>
          {title}
        </span>
      )}
      <button className="icon-button pin-button" title="Pin" onClick={onTogglePin}>
        <Star size={16} fill={pinned ? 'currentColor' : 'none'} />
      </button>
      <div className="mode-toggle">
        <button
          className="mode-toggle-item"
          data-active={mode === 'write'}
          onClick={() => onToggleMode('write')}
        >
          <Pencil size={13} />
          Write
        </button>
        <button
          className="mode-toggle-item"
          data-active={mode === 'read'}
          onClick={() => onToggleMode('read')}
        >
          <Eye size={13} />
          Read
        </button>
      </div>
    </div>
  )
}
