import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export const PAGE_ENTER_MS = 720
export const PAGE_ENTER_STAGGER_MS = 90
export const PAGE_ENTER_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

/** Ordered entrance steps for the landing first paint. */
export const enterOrder = {
  navShell: 0,
  logo: 1,
  navLinks: 2,
  navAction: 3,
  heroTitle: 4,
  heroDesc: 5,
  heroCtaPrimary: 6,
  heroCtaSecondary: 7,
} as const

type PageEnterContextValue = {
  ready: boolean
}

const PageEnterContext = createContext<PageEnterContextValue>({ ready: true })

export function PageEnterProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setReady(true)
      return
    }
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => {
        setReady(true)
      })
    })
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
    }
  }, [])

  return <PageEnterContext.Provider value={{ ready }}>{children}</PageEnterContext.Provider>
}

export function usePageEnter() {
  return useContext(PageEnterContext)
}

/** Soft fade + rise; `order` controls sequence (0 = first). */
export function pageEnterSx(
  ready: boolean,
  order: number,
  options?: { y?: number; fade?: boolean },
) {
  const delay = order * PAGE_ENTER_STAGGER_MS
  const y = options?.y ?? 16
  const fade = options?.fade !== false

  const motion = [
    fade ? `opacity ${PAGE_ENTER_MS}ms ${PAGE_ENTER_EASE} ${delay}ms` : null,
    `transform ${PAGE_ENTER_MS}ms ${PAGE_ENTER_EASE} ${delay}ms`,
  ]
    .filter(Boolean)
    .join(', ')

  return {
    ...(fade ? { opacity: ready ? 1 : 0 } : {}),
    transform: ready ? 'translateY(0)' : `translateY(${y}px)`,
    // Keep the transition on the hidden state so the change to visible can animate.
    transition: motion,
    '@media (prefers-reduced-motion: reduce)': {
      opacity: 1,
      transform: 'none',
      transition: 'none',
      willChange: 'auto',
    },
  } as const
}
