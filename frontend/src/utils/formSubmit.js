// Shared FormSubmit send for all three forms (contact, popup, testimonial).
//
// FormSubmit's ajax endpoint became very slow/flaky (30s+ responses),
// so the forms no longer wait on it: navigator.sendBeacon posts the
// FormData fire-and-forget (a form-encoded body means no CORS preflight)
// and returns true/false synchronously, so the visitor sees
// "Message sent" instantly instead of hanging on "Sending…".
// If sendBeacon is unavailable or refuses the payload, fall back to the
// old fetch POST with a 20s AbortController timeout.
// The destination URL and email are unchanged. Resolves true when the
// send was accepted, false when it failed — never rejects.
export const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/vikas1726gh@gmail.com'

const FETCH_TIMEOUT_MS = 20000

export async function sendForm(fields) {
  const formData = new FormData()
  for (const [key, value] of Object.entries(fields)) formData.append(key, value)

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      if (navigator.sendBeacon(FORMSUBMIT_URL, formData)) return true
      // Beacon refused the payload — fall through to fetch.
    }
  } catch {
    // Beacon threw — fall through to fetch.
  }

  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
        signal: controller.signal,
      })
      return res.ok
    } finally {
      clearTimeout(timer)
    }
  } catch {
    return false
  }
}
