// deploy_website replaces the literal __PORT_5000__ token with the backend
// proxy path at deploy time. Locally (token unreplaced) we fall back to a
// relative path, which works when the dev server proxies /api -> 5000.
// Same idea for push: deploy_website replaces __PUSH_WORKER_URL__ with the
// Cloudflare Worker URL (e.g. https://k167-push.<subdomain>.workers.dev).
// Push MUST go to the Worker — Express no longer sends push.
// Site origin: https://kingdom167-react.pages.dev (Cloudflare Pages).
// PUSH_BASE is the Worker URL, NOT the Pages URL — the Pages site calls the Worker.
import { reportRequestFailure, reportRequestSuccess } from './network'

const RAW = '__PORT_5000__'
export const API_BASE = RAW.startsWith('__PORT_') ? '' : RAW

// Hardcoded — the Worker URL never changes, so no build-time token needed.
export const PUSH_BASE = 'https://k167-push.cruizerdog92.workers.dev'

// K167 remake — no legacy. All old references renamed to k167.
// There are no existing users to log out, so no migration is kept.
const TOKEN_KEY = 'k167_auth_token'
// Admin token for PUT /api/king-status on the Worker — separate from the
// Express login token, so a Worker token is never sent to Express and vice versa.
const PUSH_ADMIN_TOKEN_KEY = 'k167_push_admin_token'

// Persist token in sessionStorage so it survives page refreshes but
// is scoped to the current tab (cleared when tab closes).
let _token = null
try { _token = sessionStorage.getItem(TOKEN_KEY) } catch { /* sessionStorage may be blocked */ }

let _pushAdminToken = null
try { _pushAdminToken = sessionStorage.getItem(PUSH_ADMIN_TOKEN_KEY) } catch {}

export function setAuthToken(t) {
  _token = t
  try {
    if (t) sessionStorage.setItem(TOKEN_KEY, t)
    else sessionStorage.removeItem(TOKEN_KEY)
  } catch { /* sessionStorage may be blocked */ }
}

export function getAuthToken() { return _token }

export function setPushAdminToken(t) {
  _pushAdminToken = t
  try {
    if (t) sessionStorage.setItem(PUSH_ADMIN_TOKEN_KEY, t)
    else sessionStorage.removeItem(PUSH_ADMIN_TOKEN_KEY)
  } catch {}
}
export function getPushAdminToken() { return _pushAdminToken }

export function apiFetch(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  if (_token) headers['Authorization'] = `Bearer ${_token}`
  // Every request is also a connection test, which is a better signal than any
  // periodic poll: it is the real traffic, failing or succeeding for real.
  // A rejected fetch means the network is gone; an HTTP error (401, 500) means
  // the server answered, so the connection itself is fine.
  return fetch(`${API_BASE}${path}`, { ...options, headers }).then(
    (res) => { reportRequestSuccess(); return res },
    (err) => { reportRequestFailure(); throw err },
  )
}

export const apiJson = async (path, options = {}) => {
  const res = await apiFetch(path, options)
  if (!res.ok) {
    let msg = `Request failed (${res.status})`
    try { msg = (await res.json()).error || msg } catch {}
    throw new Error(msg)
  }
  return res.json()
}

// --- Push (Cloudflare Worker) ---
// Do NOT use apiFetch/apiJson for push: those send the Express auth token
// and hit API_BASE (Express). Push goes to PUSH_BASE with no Express token.
// For PUT /api/king-status pass { admin: true } to attach the Worker admin token.
export async function pushFetch(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  if (options.admin && _pushAdminToken) headers['Authorization'] = `Bearer ${_pushAdminToken}`
  const { admin: _admin, ...rest } = options
  return fetch(`${PUSH_BASE}${path}`, { ...rest, headers }).then(
    (res) => { reportRequestSuccess(); return res },
    (err) => { reportRequestFailure(); throw err },
  )
}

export const pushJson = async (path, options = {}) => {
  const res = await pushFetch(path, options)
  if (!res.ok) {
    let msg = `Request failed (${res.status})`
    try { msg = (await res.json()).error || msg } catch {}
    throw new Error(msg)
  }
  return res.json()
}
