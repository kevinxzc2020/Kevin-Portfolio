import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Show from './components/Show'
import Background from './components/Background'
import Skills from './components/Skills'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import DownloadStats from './components/DownloadStats'
import { useSky } from './utils/sky'

export default function App() {
  useSky()

  // A link like kevinxu.dev/#contact is opened before the page is there to scroll in, and once more when its fonts
  // have settled. After a reload the browser goes back to where it was by itself.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target || window.scrollY > 4) return
    const go = () => target.scrollIntoView({ behavior: 'instant' })
    go()
    const y = window.scrollY
    document.fonts?.ready.then(() => { if (Math.abs(window.scrollY - y) < 80) go() })
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Show />
        <Background />
        <Skills />
        <Services />
        <Contact />
      </main>
      <Footer />
      <DownloadStats />
    </>
  )
}
