import { useLayoutEffect } from 'react'
import { sky } from './daylight'

// While developing, ?hour=8.5 shows the light of another time
export const hour = import.meta.env.DEV ? Number(new URLSearchParams(location.search).get('hour')) || undefined : undefined

/* The hour in Orlando decides which way things on a wall throw their shadow and how deep its colour gets */
export function useSky() {
  useLayoutEffect(() => {
    const look = () => {
      const { lean, dusk } = sky(hour)
      document.documentElement.style.setProperty('--sun', lean.toFixed(2))
      document.documentElement.style.setProperty('--dusk', dusk.toFixed(2))
    }
    look()
    const id = setInterval(look, 60000)
    return () => clearInterval(id)
  }, [])
}
