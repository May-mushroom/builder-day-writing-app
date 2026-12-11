import { useEffect, useState } from 'react'

export default function ScrollFade({ topOffset = 0 }) {
  const [atTop, setAtTop] = useState(true)
  const [atBottom, setAtBottom] = useState(true)

  useEffect(() => {
    const update = () => {
      const scrollY = window.scrollY
      const viewport = window.innerHeight
      const full = document.documentElement.scrollHeight
      setAtTop(scrollY <= 0)
      setAtBottom(scrollY + viewport >= full - 1)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = new ResizeObserver(update)
    observer.observe(document.body)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div
        className="scroll-fade scroll-fade-top"
        style={{ top: topOffset, opacity: atTop ? 0 : 1 }}
      />
      <div className="scroll-fade scroll-fade-bottom" style={{ opacity: atBottom ? 0 : 1 }} />
    </>
  )
}
