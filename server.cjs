const express = require('express')
const Database = require('better-sqlite3')
const crypto = require('crypto')
const path = require('path')

const app = express()
app.use(express.json())

const DB_PATH = path.join(process.cwd(), 'data.db')
const db = new Database(DB_PATH)

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL,
    alliance_slug TEXT,
    display_name TEXT,
    must_change_password INTEGER DEFAULT 0
  )
`)

const SECRET = 'k167-' + (process.env.SESSION_SECRET || 'dev-only-insecure-key')

const hash = (pw) => {
  const salt = crypto.randomBytes(16)
  const digest = crypto.scryptSync(String(pw), salt, 64)
  return `scrypt$${salt.toString('hex')}$${digest.toString('hex')}`
}

// --- SEED ACCOUNTS ---
const SEED = [
  { username: 'sparta', role: 'admin', display_name: 'Sparta', alliance: 'ryo' },
  { username: 'shoni', role: 'leader', display_name: 'Shoni', alliance: 'ryo' },
  { username: 'lovelykhaos', role: 'leader', display_name: 'Lovely Khaos', alliance: 'kzk' },
  { username: 'ladycharlotte', role: 'leader', display_name: 'Lady Charlotte', alliance: 'sas' },
  { username: 'dunngeon', role: 'leader', display_name: 'Dunngeon', alliance: 'ice' },
]

const seedPassword = (username) => {
  const fromEnv = process.env[`SEED_PASSWORD_${username.toUpperCase()}`]
  if (fromEnv) return fromEnv
  const generated = crypto.randomBytes(9).toString('base64url')
  console.warn(`[seed] created account "${username}" with temporary password ${generated} -- it must be changed on first sign-in`)
  return generated
}

const exists = db.prepare('SELECT id FROM users WHERE username = ?')
const ins = db.prepare('INSERT INTO users (username, password_hash, role, alliance_slug, display_name, must_change_password) VALUES (?,?,?,?,?,1)')

for (const u of SEED) {
  if (!exists.get(u.username)) {
    ins.run(u.username, hash(seedPassword(u.username)), u.role, u.alliance, u.display_name)
  }
}

app.get('/api/health', (_req, res) => res.json({ ok: true }))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Backend listening on ${PORT}`)
})