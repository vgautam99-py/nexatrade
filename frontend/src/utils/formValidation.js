import { useCallback, useRef, useState } from 'react'

// Shared client-side validation for the testimonial, contact and popup
// forms — one set of rules, used by all three, so they can never drift.
// Rules: Name required, min 2 chars. Email required, valid format.
// Contact Number optional, but if filled must be a valid Indian mobile:
// 10 digits, optionally prefixed with +91 / 91 / 0. Message required,
// min 10 chars. Star rating (testimonial) must be at least 1 star —
// the form defaults to 5, so this only fires if a form ever defaults to 0.

export function validateName(value) {
  const v = (value || '').trim()
  if (!v) return 'Please enter your name.'
  if (v.length < 2) return 'Name must be at least 2 characters.'
  return ''
}

export function validateEmail(value) {
  const v = (value || '').trim()
  if (!v) return 'Please enter your email address.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email address.'
  return ''
}

export function validatePhone(value) {
  const raw = (value || '').trim()
  if (!raw) return '' // optional — only validated when filled in
  const digits = raw.replace(/[\s-]/g, '')
  let core = digits
  if (core.startsWith('+91')) core = core.slice(3)
  else if (core.startsWith('91') && core.length === 12) core = core.slice(2)
  else if (core.startsWith('0')) core = core.slice(1)
  if (!/^[6-9]\d{9}$/.test(core)) return 'Please enter a valid 10-digit Indian mobile number.'
  return ''
}

export function validateMessage(value) {
  const v = (value || '').trim()
  if (!v) return 'Please write your message.'
  if (v.length < 10) return 'Message must be at least 10 characters.'
  return ''
}

export function validateRating(rating) {
  if (!rating || rating < 1) return 'Please pick a star rating.'
  return ''
}

// Full-form validators — return an errors map with only failing fields.
export function validateContactValues(values) {
  return {
    name: validateName(values.name),
    phone: validatePhone(values.phone),
    email: validateEmail(values.email),
    message: validateMessage(values.message),
  }
}

export function validateTestimonialValues(values) {
  return {
    name: validateName(values.name),
    message: validateMessage(values.message),
    rating: validateRating(values.rating),
  }
}

// Hook shared by all three forms: holds inline errors, re-validates a
// field live once it has shown an error, and focuses the first invalid
// field on submit. `fieldRefs` is a ref map — attach each input with
// ref={(el) => { fieldRefs.current.<field> = el }}.
export function useFormValidation(validateFn) {
  const [errors, setErrors] = useState({})
  const fieldRefs = useRef({})

  const validateAll = useCallback(
    (values) => {
      const raw = validateFn(values)
      const clean = Object.fromEntries(Object.entries(raw).filter(([, msg]) => msg))
      setErrors(clean)
      const firstInvalid = Object.keys(clean)[0] || null
      return { isValid: !firstInvalid, errors: clean, firstInvalid }
    },
    [validateFn],
  )

  // Re-check one field while the user fixes it (only called once the
  // field already has an error, so the message clears as they type).
  const revalidateField = useCallback(
    (name, values) => {
      setErrors((prev) => {
        if (!prev[name]) return prev
        const msg = validateFn(values)[name]
        const next = { ...prev }
        if (msg) next[name] = msg
        else delete next[name]
        return next
      })
    },
    [validateFn],
  )

  const focusFirstInvalid = useCallback((firstInvalid) => {
    if (!firstInvalid) return
    fieldRefs.current[firstInvalid]?.focus()
  }, [])

  const resetValidation = useCallback(() => setErrors({}), [])

  return { errors, fieldRefs, validateAll, revalidateField, focusFirstInvalid, resetValidation }
}
