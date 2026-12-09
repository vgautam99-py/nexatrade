import { createContext, useCallback, useContext, useRef, useState } from 'react'

const ToastContext = createContext(() => {})

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const showToast = useCallback((message) => {
    setToast(message)
    if (timer.current) clearTimeout(timer.current)
    // 5 seconds — long enough to actually read, and tap to dismiss sooner.
    timer.current = setTimeout(() => setToast(null), 5000)
  }, [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <button
          type="button"
          className="toast"
          role="status"
          onClick={() => setToast(null)}
          aria-label="Dismiss notification"
        >
          <span className="toast-check" aria-hidden="true">
            ✓
          </span>
          {toast}
        </button>
      )}
    </ToastContext.Provider>
  )
}
