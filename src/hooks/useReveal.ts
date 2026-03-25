import { useEffect, useRef } from 'react'

export function useReveal() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    const el = ref.current
    if (el) {
      const reveals = el.querySelectorAll('.reveal')
      if (reveals.length) {
        reveals.forEach((r) => observer.observe(r))
      } else {
        observer.observe(el)
      }
    }

    return () => observer.disconnect()
  }, [])

  return ref
}
