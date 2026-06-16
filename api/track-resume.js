// Vercel serverless function — logs a resume download to Supabase.
// Called via fire-and-forget POST from Hero.jsx when user clicks Resume button.
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export default async function handler(req, res) {
  // Allow only POST (and HEAD for healthcheck)
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // Best-effort insert. Don't surface DB errors to client.
    const { error } = await supabase.from('resume_downloads').insert({
      // downloaded_at defaults to now() in Postgres
      user_agent: req.headers['user-agent']?.slice(0, 300) || null,
      referer: req.headers['referer']?.slice(0, 300) || null,
    })
    if (error) console.error('[track-resume] insert error:', error.message)
  } catch (err) {
    console.error('[track-resume] exception:', err)
  }

  // Always 200 OK so the client doesn't see failures
  return res.status(200).json({ ok: true })
}
