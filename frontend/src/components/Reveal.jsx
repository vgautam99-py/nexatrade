import { useEffect, useRef, useState } from 'react'

// Scroll-reveal wrapper: elements start hidden (opacity 0, translated
// down — see .reveal in app.css) and reveal as soon as 10% of the element
// is in the viewport (threshold 0.1). The class toggles BOTH ways, so
// scrolling back up hides elements again and they re-animate on re-entry.
// Falls back to visible immediately when the API is unavailable.
export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setVisible(entry.isIntersecting)
        })
      },
      { threshold: 0.1, rootMargin: '0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
