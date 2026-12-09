const path = require('path')
const express = require('express')
const config = require('./config')

const app = express()
const distDir = path.join(__dirname, '..', '..', 'frontend', 'dist')

// Security headers (no helmet dependency in v1.2 — explicit headers).
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
      "font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'",
  )
  next()
})

// Light rate limit on /api only (100 requests / minute / IP, in-memory).
const apiHits = new Map()
app.use('/api', (req, res, next) => {
  const now = Date.now()
  const key = req.ip || 'unknown'
  const hits = (apiHits.get(key) || []).filter((t) => now - t < 60_000)
  hits.push(now)
  apiHits.set(key, hits)
  if (hits.length > 100) return res.status(429).json({ error: 'Too many requests' })
  next()
})

app.get('/api/v1/health', require('./routes/health'))
app.get('/api/v1/config', require('./routes/config'))

// Static React build: hashed assets are immutable, index.html is not cached.
app.use(
  '/assets',
  express.static(path.join(distDir, 'assets'), { immutable: true, maxAge: '1y' }),
)
app.use(express.static(distDir, { index: false, maxAge: '1h' }))

// SPA fallback: / and /contact (and any unknown route) serve index.html.
app.get('*', (req, res) => {
  res.sendFile(path.join(distDir, 'index.html'), (err) => {
    if (err) {
      res.status(503).send('NexaTrade is starting up — run `npm run build` in frontend/ first.')
    }
  })
})

app.listen(config.port, () => {
  console.log(
    `NexaTrade running on port ${config.port} (${config.nodeEnv}) — WhatsApp: ${
      config.whatsappNumber ? 'configured' : 'missing'
    }, Telegram: ${config.telegramUrl ? 'configured' : 'not configured'}`,
  )
})
