import { alpha, Box, Button, Container } from '@mui/material'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link as RouterLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MarketingBrandMark } from '@/components/marketing/MarketingBrandMark'
import { MarketingMegaMenu, PRIMARY_LINKS } from '@/components/marketing/MarketingMegaMenu'
import { CloseIcon, MenuIcon } from '@/components/marketing/NavMenuIcons'
import {
  NAV_BAR_RADIUS,
  NAV_MENU_EASE_IN,
  NAV_MENU_EASE_OUT,
  NAV_MENU_ENTER_MS,
  NAV_MENU_EXIT_MS,
  NAV_SHELL_PADDING_X,
  NAV_SHELL_PADDING_Y,
  navChipSx,
  PILL_MAX_WIDTH,
} from '@/components/marketing/navTokens'
import { enterOrder, pageEnterSx, usePageEnter } from '@/components/marketing/pageEnter'
import { brand } from '@/theme/brand'

const shellShadow = `0 4px 24px ${alpha(brand.navy, 0.06)}, 0 1px 2px ${alpha(brand.navy, 0.04)}`
const shellBorder = `1px solid ${alpha(brand.navy, 0.08)}`

export function MarketingNavbar() {
  const { t } = useTranslation()
  const { ready } = usePageEnter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [panelPresent, setPanelPresent] = useState(false)
  const [panelRevealed, setPanelRevealed] = useState(false)
  const unmountTimerRef = useRef<number | null>(null)
  const panelWasMountedRef = useRef(false)

  const clearUnmountTimer = useCallback(() => {
    if (unmountTimerRef.current != null) {
      window.clearTimeout(unmountTimerRef.current)
      unmountTimerRef.current = null
    }
  }, [])

  const finishPanelUnmount = useCallback(() => {
    clearUnmountTimer()
    setPanelPresent(false)
    setPanelRevealed(false)
  }, [clearUnmountTimer])

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), [])

  useEffect(() => {
    if (menuOpen) {
      clearUnmountTimer()
      panelWasMountedRef.current = true
      setPanelPresent(true)
      setPanelRevealed(false)
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setPanelRevealed(true))
      })
      return () => cancelAnimationFrame(raf)
    }

    if (!panelWasMountedRef.current) return

    setPanelRevealed(false)
    clearUnmountTimer()
    unmountTimerRef.current = window.setTimeout(finishPanelUnmount, NAV_MENU_EXIT_MS + 40)
    return clearUnmountTimer
  }, [menuOpen, clearUnmountTimer, finishPanelUnmount])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, closeMenu])

  useEffect(() => {
    if (!panelPresent) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [panelPresent])

  const panelDuration = panelRevealed ? NAV_MENU_ENTER_MS : NAV_MENU_EXIT_MS
  const panelEase = panelRevealed ? NAV_MENU_EASE_OUT : NAV_MENU_EASE_IN
  const showMenuAsOpen = panelPresent
  const menuAttached = panelPresent
  const panelExiting = panelPresent && !menuOpen

  const pageScrim =
    panelPresent &&
    createPortal(
      <Box
        role="presentation"
        aria-hidden
        onClick={closeMenu}
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: (muiTheme) => muiTheme.zIndex.appBar,
          bgcolor: alpha(brand.navy, 0.08),
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          opacity: panelRevealed ? 1 : 0,
          transition: `opacity ${panelDuration}ms ${panelEase}`,
          pointerEvents: panelRevealed ? 'auto' : 'none',
        }}
      />,
      document.body,
    )

  return (
    <>
      {pageScrim}
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: (muiTheme) => muiTheme.zIndex.appBar + 1,
          pt: { xs: 2, md: 2.75 },
          pb: { xs: 0.5, md: 0.75 },
          px: { xs: 1.25, sm: 2.5 },
          bgcolor: 'transparent',
          width: '100%',
          maxWidth: '100vw',
          boxSizing: 'border-box',
        }}
      >
        <Container
          maxWidth={false}
          disableGutters
          sx={{ width: '100%', maxWidth: PILL_MAX_WIDTH, mx: 'auto' }}
        >
          <Box sx={{ position: 'relative', width: '100%' }}>
            {/* Header track — top of unified card */}
            <Box
              sx={{
                position: 'relative',
                zIndex: 2,
                width: '100%',
                boxSizing: 'border-box',
                borderRadius: menuAttached
                  ? `${NAV_BAR_RADIUS}px ${NAV_BAR_RADIUS}px 0 0`
                  : `${NAV_BAR_RADIUS}px`,
                bgcolor: '#ffffff',
                border: shellBorder,
                borderBottom: menuAttached ? 'none' : shellBorder,
                boxShadow: menuAttached ? 'none' : shellShadow,
                py: NAV_SHELL_PADDING_Y,
                px: NAV_SHELL_PADDING_X,
                // Rise only — children fade in order (avoids nested opacity)
                ...pageEnterSx(ready, enterOrder.navShell, { y: 12, fade: false }),
                transition: [
                  pageEnterSx(ready, enterOrder.navShell, { y: 12, fade: false }).transition,
                  `border-radius ${NAV_MENU_EXIT_MS}ms ${NAV_MENU_EASE_IN}`,
                  `box-shadow ${NAV_MENU_EXIT_MS}ms ${NAV_MENU_EASE_IN}`,
                ].join(', '),
                '@media (prefers-reduced-motion: reduce)': {
                  opacity: 1,
                  transform: 'none',
                  transition: 'none',
                },
              }}
            >
              <Box
                sx={{
                  display: { xs: 'flex', md: 'grid' },
                  justifyContent: { xs: 'space-between', md: 'stretch' },
                  alignItems: 'center',
                  gridTemplateColumns: {
                    md: 'minmax(0, auto) minmax(0, 1fr) minmax(0, auto)',
                  },
                  columnGap: { md: 0.75 },
                  width: '100%',
                }}
              >
                {/* Right (RTL start): logo */}
                <Box
                  sx={{
                    display: 'flex',
                    flexShrink: 0,
                    justifySelf: 'start',
                    alignItems: 'center',
                    minWidth: 0,
                    ...pageEnterSx(ready, enterOrder.logo, { y: 10 }),
                  }}
                >
                  <Box
                    component={RouterLink}
                    to="/"
                    onClick={closeMenu}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      textDecoration: 'none',
                      color: brand.navy,
                      minWidth: 0,
                      maxWidth: '100%',
                      overflow: 'hidden',
                    }}
                  >
                    <MarketingBrandMark size={26} alt={t('appName')} />
                    <Box
                      component="span"
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.9375rem',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {t('appName')}
                    </Box>
                  </Box>
                </Box>

                {/* Desktop: primary links in the bar */}
                <Box
                  component="nav"
                  aria-label={t('nav.menu')}
                  sx={{
                    display: { xs: 'none', md: 'flex' },
                    justifySelf: 'center',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: { md: 0.25, lg: 0.5 },
                    minWidth: 0,
                    maxWidth: '100%',
                    overflow: 'hidden',
                  }}
                >
                  {PRIMARY_LINKS.map((item, index) => {
                    const isInternalRoute = item.to.startsWith('/') && !item.to.includes('#')
                    const enter = pageEnterSx(ready, enterOrder.navLinks + index * 0.35, { y: 8 })
                    const linkSx = {
                      px: { md: 0.75, lg: 1 },
                      py: 0.5,
                      borderRadius: '8px',
                      color: brand.navy,
                      textDecoration: 'none',
                      fontSize: { md: '0.75rem', lg: '0.8125rem' },
                      fontWeight: 500,
                      lineHeight: 1.2,
                      whiteSpace: 'nowrap' as const,
                      ...enter,
                      transition:
                        enter.transition === 'none'
                          ? 'background-color 0.15s ease'
                          : `${enter.transition}, background-color 0.15s ease`,
                      '&:hover': { bgcolor: alpha(brand.navy, 0.06) },
                    }
                    return isInternalRoute ? (
                      <Box
                        key={item.key}
                        component={RouterLink}
                        to={item.to}
                        onClick={closeMenu}
                        sx={linkSx}
                      >
                        {t(item.key)}
                      </Box>
                    ) : (
                      <Box
                        key={item.key}
                        component="a"
                        href={item.to}
                        onClick={closeMenu}
                        sx={linkSx}
                      >
                        {t(item.key)}
                      </Box>
                    )
                  })}
                </Box>

                {/* CTA — desktop only in the bar (mobile uses hero CTA) */}
                <Box
                  sx={{
                    display: { xs: 'none', md: 'flex' },
                    flexShrink: 0,
                    justifySelf: 'end',
                    minWidth: 0,
                    ...pageEnterSx(ready, enterOrder.navAction, { y: 10 }),
                  }}
                >
                  <Button
                    component={RouterLink}
                    to="/register"
                    variant="contained"
                    color="primary"
                    onClick={closeMenu}
                    sx={{
                      borderRadius: '9999px',
                      height: 32,
                      px: { xs: 1.25, sm: 1.75 },
                      py: 0,
                      minWidth: 0,
                      fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                      fontWeight: 600,
                      textTransform: 'none',
                      boxShadow: 'none',
                      whiteSpace: 'nowrap',
                      maxWidth: '100%',
                      '&.MuiButton-root': { borderRadius: '9999px' },
                      '&:hover': { boxShadow: 'none' },
                    }}
                  >
                    {t('hero.ctaPrimary')}
                  </Button>
                </Box>

                {/* Mobile: burger on the left (RTL end) */}
                <Box
                  sx={{
                    display: { xs: 'flex', md: 'none' },
                    flexShrink: 0,
                    ...pageEnterSx(ready, enterOrder.navAction, { y: 10 }),
                  }}
                >
                  <Box
                    component="button"
                    type="button"
                    onClick={toggleMenu}
                    aria-expanded={showMenuAsOpen}
                    aria-label={showMenuAsOpen ? t('nav.close') : t('nav.menu')}
                    sx={{
                      ...navChipSx,
                      px: 0.75,
                      width: 32,
                      minWidth: 32,
                      bgcolor: showMenuAsOpen ? 'transparent' : `${brand.navy}0f`,
                      border: showMenuAsOpen ? `1px solid ${alpha(brand.navy, 0.14)}` : 'none',
                      '&:hover': {
                        bgcolor: showMenuAsOpen ? alpha(brand.navy, 0.04) : `${brand.navy}18`,
                      },
                    }}
                  >
                    {showMenuAsOpen ? <CloseIcon /> : <MenuIcon />}
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Menu body — bottom of same card, overlays page (no gap, no layout push) */}
            {panelPresent ? (
              <Box
                sx={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  zIndex: 1,
                  boxSizing: 'border-box',
                  borderRadius: `0 0 ${NAV_BAR_RADIUS}px ${NAV_BAR_RADIUS}px`,
                  bgcolor: '#ffffff',
                  border: shellBorder,
                  borderTop: `1px solid ${alpha(brand.navy, 0.08)}`,
                  boxShadow: shellShadow,
                  px: NAV_SHELL_PADDING_X,
                  pt: 1,
                  pb: NAV_SHELL_PADDING_Y,
                  opacity: panelRevealed ? 1 : 0,
                  // Soft slide only on open; hold Y on close to avoid clip/jump
                  transform: panelRevealed
                    ? 'translateY(0)'
                    : panelExiting
                      ? 'translateY(0)'
                      : 'translateY(-8px)',
                  transformOrigin: 'top center',
                  transition: panelExiting
                    ? `opacity ${panelDuration}ms ${panelEase}`
                    : [
                        `opacity ${panelDuration}ms ${panelEase}`,
                        `transform ${panelDuration}ms ${panelEase}`,
                      ].join(', '),
                  willChange: 'opacity, transform',
                  pointerEvents: panelRevealed ? 'auto' : 'none',
                  maxHeight: { xs: 'min(72vh, 520px)', md: 'min(78vh, 640px)' },
                  overflowY: 'auto',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  '&::-webkit-scrollbar': { display: 'none' },
                }}
              >
                <MarketingMegaMenu
                  revealed={panelRevealed}
                  exiting={panelExiting}
                  onNavigate={closeMenu}
                />
              </Box>
            ) : null}
          </Box>
        </Container>
      </Box>
    </>
  )
}