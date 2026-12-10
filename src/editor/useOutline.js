import { useEffect, useState } from 'react'

export function useOutline(editor) {
  const [headings, setHeadings] = useState([])

  useEffect(() => {
    if (!editor) return

    const update = () => {
      const found = []
      editor.state.doc.descendants((node, pos) => {
        if (node.type.name === 'heading') {
          found.push({
            id: `heading-${pos}`,
            pos,
            level: node.attrs.level,
            text: node.textContent || 'untitled',
          })
        }
      })
      setHeadings(found)
    }

    update()
    editor.on('update', update)
    return () => editor.off('update', update)
  }, [editor])

  const jumpTo = (pos) => {
    if (!editor) return
    editor.chain().focus().setTextSelection(pos).scrollIntoView().run()
  }

  return { headings, jumpTo }
}
