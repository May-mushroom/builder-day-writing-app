import { useEffect, useRef, useState } from 'react'

const REST_DELAY = 500

export default function FakeCaret({ editor, containerRef }) {
  const caretRef = useRef(null)
  const restTimer = useRef(null)
  const [visible, setVisible] = useState(false)
  const [resting, setResting] = useState(false)

  useEffect(() => {
    if (!editor) return

    const clearRestTimer = () => {
      if (restTimer.current) clearTimeout(restTimer.current)
    }

    const update = () => {
      const { selection } = editor.state
      const container = containerRef.current
      const caret = caretRef.current
      if (!container || !caret || !selection.empty || !editor.isFocused || !editor.isEditable) {
        clearRestTimer()
        setVisible(false)
        setResting(false)
        return
      }

      const coords = editor.view.coordsAtPos(selection.from)
      const containerRect = container.getBoundingClientRect()
      caret.style.transform = `translate(${coords.left - containerRect.left}px, ${coords.top - containerRect.top}px)`
      caret.style.height = `${coords.bottom - coords.top}px`
      setVisible(true)

      setResting(false)
      clearRestTimer()
      restTimer.current = setTimeout(() => setResting(true), REST_DELAY)
    }

    const hide = () => {
      clearRestTimer()
      setVisible(false)
      setResting(false)
    }

    update()
    editor.on('selectionUpdate', update)
    editor.on('transaction', update)
    editor.on('focus', update)
    editor.on('blur', hide)

    return () => {
      clearRestTimer()
      editor.off('selectionUpdate', update)
      editor.off('transaction', update)
      editor.off('focus', update)
      editor.off('blur', hide)
    }
  }, [editor, containerRef])

  const className = ['fake-caret', visible && 'fake-caret-visible', resting && 'fake-caret-resting']
    .filter(Boolean)
    .join(' ')

  return <div ref={caretRef} className={className} />
}
