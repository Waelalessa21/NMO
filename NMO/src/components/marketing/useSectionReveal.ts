import { useEffect, useRef, useState } from 'react'

/** Soft reveal when a section scrolls into view. */
export function useSectionReveal(options?: { rootMargin?: string; threshold?: number }) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setInView(true)
      return
    }
    const el = sectionRef.current
    if (!el) return

    let done = false
    const finish = () => {
      if (done) return
      done = true
      setInView(true)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) finish()
      },
      {
        threshold: options?.threshold ?? 0.12,
        rootMargin: options?.rootMargin ?? '0px 0px -8% 0px',
      },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [options?.rootMargin, options?.threshold])

  return { sectionRef, inView }
}
