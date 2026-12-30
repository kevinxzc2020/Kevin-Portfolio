/* Resume download. Every place that offers it goes through here so the count stays right. */
export default function ResumeLink({ className, children, onClick }) {
  function handleClick() {
    // Fire-and-forget tracking ping (don't block the download)
    fetch('/api/track-resume', { method: 'POST', keepalive: true }).catch(() => {})
    onClick?.()
  }

  return (
    <a href="/Kevin_Xu_Resume.pdf" download="Kevin_Xu_Resume.pdf" className={className} onClick={handleClick}>
      {children}
    </a>
  )
}
