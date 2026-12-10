import { useCallback, useEffect, useRef, useState } from 'react'
import { useContact, useWhatsAppUrl } from '../config/ContactContext'
import { useToast } from './Toast'
import { IconMail, IconTelegram, IconWhatsApp } from './Icons'

// Floating speed-dial, bottom-right: ONE "+" button. Tapping it fans the
// three contact actions (WhatsApp, Telegram, Email) out upward with a
// staggered animation; tapping again, tapping outside, or Esc closes it.
// The "+" rotates 45° into an "×" while open. The whole button is
// draggable — mouse or touch — so the visitor can move it out of the way;
// its position is saved in localStorage and restored on the next visit.
// The email address lives in the mailto: link only and is never displayed
// as text on the page.
const EMAIL_HREF = 'mailto:vikas1726gh@gmail.com'
const POS_KEY = 'nexatrade-fab-pos'
const SIZE = 56
const MARGIN = 20
const DRAG_THRESHOLD = 6

function clampPos(x, y) {
  const maxX = Math.max(MARGIN, window.innerWidth - SIZE - 8)
  const maxY = Math.max(MARGIN, window.innerHeight - SIZE - 8)
  return {
    x: Math.min(Math.max(8, x), maxX),
    y: Math.min(Math.max(8, y), maxY),
  }
}

function defaultPos() {
  return {
    x: window.innerWidth - SIZE - MARGIN,
    y: window.innerHeight - SIZE - MARGIN,
  }
}

function loadPos() {
  try {
    const raw = localStorage.getItem(POS_KEY)
    if (!raw) return defaultPos()
    const saved = JSON.parse(raw)
    if (typeof saved.x !== 'number' || typeof saved.y !== 'number') return defaultPos()
    return clampPos(saved.x, saved.y)
  } catch {
    return defaultPos()
  }
}

export default function FloatingWhatsApp() {
  const href = useWhatsAppUrl('generic')
  const { telegramUrl } = useContact()
  const showToast = useToast()
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState(loadPos)
  // Latest position, so the drag-end save never writes a stale render's value.
  const posRef = useRef(pos)
  const wrapRef = useRef(null)
  const dragRef = useRef(null)
  const movedRef = useRef(false)

  // Keep the saved position inside the viewport when it changes size.
  useEffect(() => {
    const onResize = () => setPos((p) => clampPos(p.x, p.y))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Close on outside tap and on Escape.
  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open ])

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    movedRef.current = false
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    const drag = dragRef.current
    if (!drag || e.pointerId !== drag.pointerId) return
    const dx = e.clientX - drag.startX
    const dy = e.clientY - drag.startY
    if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) {
      movedRef.current = true
    }
    if (movedRef.current) {
      const next = clampPos(drag.origX + dx, drag.origY + dy)
      posRef.current = next
      setPos(next)
    }
  }

  const endDrag = (e) => {
    const drag = dragRef.current
    if (!drag || e.pointerId !== drag.pointerId) return
    dragRef.current = null
    if (movedRef.current) {
      try {
        localStorage.setItem(POS_KEY, JSON.stringify(posRef.current))
      } catch {
        // Private mode / storage blocked — position just won't persist.
      }
    }
  }

  // Toggle on tap. A drag's synthetic click is ignored via movedRef, so
  // dragging never opens/closes the menu. Keyboard Enter/Space fires
  // click with no pointer events, so it toggles normally.
  const onMainClick = () => {
    if (movedRef.current) {
      movedRef.current = false
      return
    }
    setOpen((v) => !v)
  }

  const closeAfterAction = useCallback(() => setOpen(false), [])

  return (
    <div
      className="floating-fab"
      ref={wrapRef}
      style={{ left: pos.x, top: pos.y }}
      aria-label="Quick contact"
    >
      <div className={`fab-actions${open ? ' open' : ''}`} aria-hidden={!open}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-btn floating-wa"
          aria-label="Chat with the expert on WhatsApp"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            closeAfterAction()
            showToast('Opening WhatsApp…')
          }}
        >
          <IconWhatsApp />
        </a>
        {telegramUrl ? (
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-btn floating-tg"
            aria-label="Chat with the expert on Telegram"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              closeAfterAction()
              showToast('Opening Telegram…')
            }}
          >
            <IconTelegram />
          </a>
        ) : null}
        <a
          href={EMAIL_HREF}
          className="floating-btn floating-mail"
          aria-label="Email the expert"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            closeAfterAction()
            showToast('Opening email…')
          }}
        >
          <IconMail />
        </a>
      </div>
      <button
        type="button"
        className="floating-btn fab-main"
        aria-label={open ? 'Close contact options' : 'Open contact options'}
        aria-expanded={open}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={onMainClick}
      >
        <span className="fab-plus" aria-hidden="true">
          +
        </span>
      </button>
    </div>
  )
}
