// Persistent flag: once the visitor has successfully sent a message
// through the contact form OR the popup form, the auto-popup must never
// appear again — not even in later sessions. Kept separate from the
// once-per-session sessionStorage flag, which still applies to visitors
// who have not submitted anything.
export const CONTACT_SUBMITTED_KEY = 'nexatrade-contact-submitted'

export function hasContactSubmitted() {
  try {
    return localStorage.getItem(CONTACT_SUBMITTED_KEY) === '1'
  } catch {
    return false
  }
}

export function markContactSubmitted() {
  try {
    localStorage.setItem(CONTACT_SUBMITTED_KEY, '1')
  } catch {
    // Storage blocked — the popup may still show next session; harmless.
  }
}
