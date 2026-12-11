import { useState } from 'react'

export default function Outline({ headings, onJump }) {
  const [open, setOpen] = useState(false)

  if (headings.length === 0) return null

  return (
    <div
      className="outline-zone"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {open && (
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
      <div className="outline-dashes" style={{ opacity: open ? 0 : 1 }}>
        {headings.map((h) => (
          <div
            key={h.id}
            className="outline-dash"
            style={{ width: Math.max(10, 24 - (h.level - 1) * 6) }}
          />
        ))}
      </div>
    </div>
  )
}
