import { useEffect, useRef, useState } from 'react'
import { FolderOpen, Star } from 'lucide-react'

export default function FileMenu({ documents, currentId, onOpen }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  return (
    <div className="file-menu" ref={rootRef}>
      <button className="icon-button" title="Open file" onClick={() => setOpen((v) => !v)}>
        <FolderOpen size={18} />
      </button>
      {open && (
        <div className="file-menu-panel">
          <p className="outline-label">Files</p>
          {documents.length === 0 && <p className="file-menu-empty">No documents yet</p>}
          {documents.map((d) => (
            <button
              key={d.id}
              className="file-menu-item"
              data-active={d.id === currentId}
              onClick={() => {
                onOpen(d.id)
                setOpen(false)
              }}
            >
              {d.pinned && <Star size={12} className="file-menu-pin" fill="currentColor" />}
              <span className="file-menu-title">{d.title || 'untitled'}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
