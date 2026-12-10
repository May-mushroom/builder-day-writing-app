import { useEffect, useRef, useState } from 'react'
import { FilePlus, ChevronDown, Star } from 'lucide-react'
import FileMenu from './FileMenu'

const HIDE_DELAY = 10000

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
}) {
  const [visible, setVisible] = useState(true)
  const [editingTitle, setEditingTitle] = useState(false)
  const hideTimer = useRef(null)

  const clearHideTimer = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
  }

  const scheduleHide = () => {
    clearHideTimer()
    hideTimer.current = setTimeout(() => setVisible(false), HIDE_DELAY)
  }

  useEffect(() => {
    const onMouseMove = (e) => {
      if (e.clientY <= 48) {
        setVisible(true)
        clearHideTimer()
      } else if (visible) {
        scheduleHide()
      }
    }
    window.addEventListener('mousemove', onMouseMove)
    scheduleHide()
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      clearHideTimer()
    }
  }, [visible])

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
    </div>
  )
}
