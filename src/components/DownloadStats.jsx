// Hidden owner-only widget: type 's-s-s' anywhere on the page to reveal
// today's resume download count + all-time total. Auto-hides after 6 seconds.
// Not an easter egg for visitors — this is just an admin shortcut for Kevin.
import { useEffect, useState } from 'react'

export default function DownloadStats() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    let buffer = ''
    let resetTimer = null
    let hideTimer = null

    async function fetchCount() {
      setLoading(true)
      setError(false)
      try {
        const res = await fetch('/api/resume-count', { cache: 'no-store' })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        setStats(data)
        // Auto-hide after 6s
        clearTimeout(hideTimer)
        hideTimer = setTimeout(() => setStats(null), 6000)
      } catch (err) {
        console.error('[DownloadStats] fetch error:', err)
        setError(true)
        clearTimeout(hideTimer)
        hideTimer = setTimeout(() => setError(false), 4000)
      } finally {
        setLoading(false)
      }
    }

    function onKey(e) {
      // Ignore keystrokes inside form fields so it doesn't trigger while typing
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) {
        buffer = ''
        return
      }

      // Only build buffer for 's' keys; any other key resets it
      if (e.key === 's') {
        buffer += 's'
        if (buffer === 'sss') {
          buffer = ''
          fetchCount()
        }
      } else {
        buffer = ''
      }

      // Reset buffer if user pauses for >1.2s
      clearTimeout(resetTimer)
      resetTimer = setTimeout(() => { buffer = '' }, 1200)
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(resetTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (!stats && !loading && !error) return null

  const baseStyle = {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    background: '#0f1117',
    color: 'white',
    padding: '18px 24px',
    borderRadius: '14px',
    fontSize: '14px',
    boxShadow: '0 18px 50px rgba(0, 0, 0, 0.35)',
    zIndex: 99999,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    minWidth: '200px',
    animation: 'dlStatsIn 0.25s ease',
  }

  return (
    <>
      <style>{`
        @keyframes dlStatsIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div
        style={baseStyle}
        onClick={() => { setStats(null); setError(false) }}
        title="Click to dismiss"
      >
        {loading && (
          <div style={{ opacity: 0.7 }}>Loading…</div>
        )}
        {error && !loading && (
          <div style={{ color: '#f87171' }}>Could not fetch stats</div>
        )}
        {stats && !loading && (
          <>
            <div style={{
              opacity: 0.55,
              fontSize: '10px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}>
              Resume Downloads · {stats.date}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}>
              <div>
                <div style={{
                  fontSize: '36px',
                  fontWeight: 900,
                  color: '#22c55e',
                  lineHeight: 1,
                  letterSpacing: '-1px',
                }}>
                  {stats.today}
                </div>
                <div style={{ opacity: 0.5, fontSize: '11px', marginTop: '4px' }}>today</div>
              </div>
              <div style={{ opacity: 0.4, fontSize: '11px' }}>·</div>
              <div>
                <div style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  lineHeight: 1,
                  opacity: 0.85,
                }}>
                  {stats.total}
                </div>
                <div style={{ opacity: 0.5, fontSize: '11px', marginTop: '4px' }}>all-time</div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}
