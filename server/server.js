import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import dotenv from 'dotenv'
dotenv.config({ path: join(dirname(fileURLToPath(import.meta.url)), '.env') })

import express from 'express'
import cors from 'cors'
import axios from 'axios'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }))
app.use(express.json())

// ─── Token cache (in-memory, valid for ~23h) ────────────────────────────────
let cachedToken = null
let tokenExpiresAt = 0

async function getManagementToken() {
  if (cachedToken && Date.now() < tokenExpiresAt) return cachedToken

  const { data } = await axios.post(
    `https://${process.env.AUTH0_DOMAIN}/oauth/token`,
    {
      grant_type:    'client_credentials',
      client_id:     process.env.AUTH0_M2M_CLIENT_ID,
      client_secret: process.env.AUTH0_M2M_CLIENT_SECRET,
      audience:      `https://${process.env.AUTH0_DOMAIN}/api/v2/`,
    },
    { headers: { 'Content-Type': 'application/json' } },
  )

  cachedToken = data.access_token
  // Expire 60s before actual expiry to avoid clock-skew issues
  tokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000
  return cachedToken
}

// ─── POST /api/save-draft ────────────────────────────────────────────────────
// Body: { email?: string, phone?: string, formState: { step, institution, description, amount } }
app.post('/api/save-draft', async (req, res) => {
  const { email, phone, formState } = req.body

  if (!email && !phone) {
    return res.status(400).json({ error: 'email or phone is required' })
  }
  if (!formState) {
    return res.status(400).json({ error: 'formState is required' })
  }

  // Only email-based Passwordless is modelled here.
  // Phone (SMS) follows the same pattern with connection:"sms".
  if (!email) {
    return res.status(400).json({ error: 'SMS Passwordless support requires a separate connection setup. Use email for this POC.' })
  }

  try {
    const token = await getManagementToken()
    const mgmtBase = `https://${process.env.AUTH0_DOMAIN}/api/v2`
    const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

    const saved_complaint_draft = {
      step:        formState.step        ?? 1,
      institution: formState.institution ?? '',
      description: formState.description ?? '',
      amount:      formState.amount      ?? '',
      saved_at:    new Date().toISOString(),
    }

    // ── 1. Check if user already exists ────────────────────────────────────
    const searchRes = await axios.get(`${mgmtBase}/users`, {
      headers,
      params: {
        q:              `email:"${email}" AND identities.connection:"email"`,
        search_engine:  'v3',
        fields:         'user_id,email',
        include_fields: true,
      },
    })

    const existingUsers = searchRes.data

    if (existingUsers.length > 0) {
      // ── 2a. User exists — PATCH user_metadata ──────────────────────────
      const userId = existingUsers[0].user_id
      await axios.patch(
        `${mgmtBase}/users/${encodeURIComponent(userId)}`,
        { user_metadata: { saved_complaint_draft } },
        { headers },
      )
      return res.json({ success: true, userId, action: 'updated' })
    }

    // ── 2b. New user — POST to create under Passwordless email connection ──
    // client_id must reference the SPA app that has the email connection enabled,
    // not the M2M app — Auth0 validates the connection against this client.
    const createRes = await axios.post(
      `${mgmtBase}/users`,
      {
        connection:     'email',
        email:          email,
        email_verified: true,
        client_id:      process.env.AUTH0_SPA_CLIENT_ID,
        user_metadata:  { saved_complaint_draft },
      },
      { headers },
    )

    return res.json({ success: true, userId: createRes.data.user_id, action: 'created' })

  } catch (err) {
    const errData = err.response?.data || {}
    const msg = errData.message || errData.error_description || errData.error || err.message
    console.error('[save-draft] Auth0 error:', JSON.stringify(errData), err.message)
    return res.status(500).json({ error: msg, detail: errData })
  }
})

// ─── GET /api/user-draft/:email ──────────────────────────────────────────────
// Retrieve draft metadata for a given email (used by post-login flow if needed).
app.get('/api/user-draft/:email', async (req, res) => {
  const { email } = req.params
  if (!email) return res.status(400).json({ error: 'email param required' })

  try {
    const token = await getManagementToken()
    const mgmtBase = `https://${process.env.AUTH0_DOMAIN}/api/v2`
    const headers = { Authorization: `Bearer ${token}` }

    const searchRes = await axios.get(`${mgmtBase}/users`, {
      headers,
      params: {
        q:             `email:"${email}" AND identities.connection:"email"`,
        search_engine: 'v3',
        fields:        'user_id,email,user_metadata',
        include_fields: true,
      },
    })

    if (!searchRes.data.length) {
      return res.status(404).json({ error: 'User not found' })
    }

    const user = searchRes.data[0]
    return res.json({
      userId: user.user_id,
      draft:  user.user_metadata?.saved_complaint_draft ?? null,
    })
  } catch (err) {
    const errData = err.response?.data || {}
    const msg = errData.message || errData.error_description || errData.error || err.message
    console.error('[user-draft] Auth0 error:', JSON.stringify(errData), err.message)
    return res.status(500).json({ error: msg, detail: errData })
  }
})

app.listen(PORT, () => {
  console.log(`AFCA backend listening on http://localhost:${PORT}`)
})
