// Vercel serverless function — returns today's resume download count.
// Fetched by DownloadStats.jsx when the user triggers the 'sss' shortcut.
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export default async function handler(req, res) {
  // Compute start-of-day in America/New_York (Orlando timezone)
  // Using simple UTC offset; for daylight-saving accuracy you'd want a tz library,
  // but we don't need to be perfectly precise — close enough.
  const now = new Date()
  const localDay = new Date(now.getTime() - 4 * 60 * 60 * 1000) // EDT offset
  localDay.setUTCHours(0, 0, 0, 0)
  const dayStartUtc = new Date(localDay.getTime() + 4 * 60 * 60 * 1000)

  try {
    // Today's count
    const { count: today, error: e1 } = await supabase
      .from('resume_downloads')
      .select('*', { count: 'exact', head: true })
      .gte('downloaded_at', dayStartUtc.toISOString())

    if (e1) throw e1

    // All-time total
    const { count: total, error: e2 } = await supabase
      .from('resume_downloads')
      .select('*', { count: 'exact', head: true })

    if (e2) throw e2

    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).json({
      today: today ?? 0,
      total: total ?? 0,
      date: localDay.toISOString().split('T')[0],
    })
  } catch (err) {
    console.error('[resume-count] error:', err)
    return res.status(500).json({ error: 'Could not fetch count' })
  }
}
