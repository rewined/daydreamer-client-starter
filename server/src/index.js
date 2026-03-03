import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import { supabase } from './config/supabase.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())
app.use(rateLimit({ windowMs: 60_000, max: 200 }))

// Auth middleware - verify Supabase JWT
const verifyAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  try {
    const token = authHeader.split(' ')[1]
    const { data: { user }, error } = await supabase.auth.getUser(token)
    if (error || !user) return res.status(401).json({ error: 'Invalid or expired token' })
    req.user = user
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Authentication failed' })
  }
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Example protected route
app.get('/api/me', verifyAuth, (req, res) => {
  res.json({ user: { id: req.user.id, email: req.user.email } })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
