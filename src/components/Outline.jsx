import { useState } from 'react'

export default function Outline({ headings, onJump }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="outline-zone"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="outline-handle" />
      {open && headings.length > 0 && (
        <div className="outline-panel">
          <p className="outline-label">Outline</p>
          {headings.map((h) => (
            <button
              key={h.id}
              className="outline-item"
              style={{ paddingLeft: 8 + (h.level - 1) * 12 }}
              onClick={() => onJump(h.pos)}
            >
              {h.text}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
