import { useEffect, useRef, useState } from 'react'

const HIDE_DELAY = 10000
export const TOP_BAR_HEIGHT = 48

export function useTopBarVisibility() {
  const [visible, setVisible] = useState(true)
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
      if (e.clientY <= TOP_BAR_HEIGHT) {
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

  return visible
}
