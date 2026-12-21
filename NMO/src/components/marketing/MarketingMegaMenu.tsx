import { alpha, Box, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  NAV_CHIP_RADIUS,
  NAV_MENU_EASE_OUT,
  NAV_MENU_TRANSITION_MS,
} from '@/components/marketing/navTokens'
import { brand } from '@/theme/brand'

export type MenuLink = {
  key: string
  to: string
}

export const PRIMARY_LINKS: MenuLink[] = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.about', to: '/#about' },
  { key: 'nav.features', to: '/#features' },
  { key: 'nav.faq', to: '/#faq' },
  { key: 'nav.privacy', to: '/privacy' },
]

const COMING_SOON_KEYS = ['nav.blog', 'nav.team', 'nav.ourWork'] as const

const linkSx = {
  display: 'block',
  py: 1,
  px: 1.25,
  borderRadius: `${NAV_CHIP_RADIUS}px`,
  color: brand.navy,
  textDecoration: 'none',
  fontSize: '0.9375rem',
  fontWeight: 500,
  lineHeight: 1.35,
  transition: 'background-color 0.15s ease',
  textAlign: 'start',
  '&:hover': { bgcolor: alpha(brand.navy, 0.06) },
}

type MarketingMegaMenuProps = {
  revealed?: boolean
  /** True while the panel is fading out — keep content visible so only the shell fades. */
  exiting?: boolean
  onNavigate?: () => void
  /** Skip column stagger on open — used for lighter mobile overlay. */
  skipEnterStagger?: boolean
  /** Hide primary links when they already live in the desktop header bar. */
  hidePrimaryLinks?: boolean
}

function columnRevealSx(
  revealed: boolean,
  index: number,
  skipEnterStagger: boolean,
  exiting: boolean,
) {
  // On close: hold content still — nested opacity/transform caused the glitch
  if (exiting) {
    return {
      opacity: 1,
      transform: 'translateY(0)',
      transition: 'none',
    }
  }

  if (skipEnterStagger) {
    return {
      opacity: revealed ? 1 : 0,
      transform: revealed ? 'translateY(0)' : 'translateY(8px)',
      transition: revealed
        ? `opacity ${NAV_MENU_TRANSITION_MS}ms ${NAV_MENU_EASE_OUT}, transform ${NAV_MENU_TRANSITION_MS}ms ${NAV_MENU_EASE_OUT}`
        : 'none',
    }
  }

  const enterDelay = 40 + index * 45
  return {
    opacity: revealed ? 1 : 0,
    transform: revealed ? 'translateY(0)' : 'translateY(10px)',
    transition: revealed
      ? `opacity ${NAV_MENU_TRANSITION_MS}ms ${NAV_MENU_EASE_OUT} ${enterDelay}ms, transform ${NAV_MENU_TRANSITION_MS}ms ${NAV_MENU_EASE_OUT} ${enterDelay}ms`
      : 'none',
  }
}

function MenuLinkItem({ item, onNavigate }: { item: MenuLink; onNavigate?: () => void }) {
  const { t } = useTranslation()
  const isInternalRoute = item.to.startsWith('/') && !item.to.includes('#')

  if (isInternalRoute) {
    return (
      <Box component={RouterLink} to={item.to} onClick={onNavigate} sx={linkSx}>
        {t(item.key)}
      </Box>
    )
  }

  return (
    <Box component="a" href={item.to} onClick={onNavigate} sx={linkSx}>
      {t(item.key)}
    </Box>
  )
}

function ComingSoonMenuGroup({
  revealed,
  exiting,
  skipEnterStagger,
}: {
  revealed: boolean
  exiting: boolean
  skipEnterStagger: boolean
}) {
  const { t } = useTranslation()

  return (
    <Box
      aria-disabled
      sx={{
        position: 'relative',
        minWidth: { md: 200 },
        minHeight: 140,
        cursor: 'not-allowed',
        userSelect: 'none',
        ...columnRevealSx(revealed, 1, skipEnterStagger, exiting),
      }}
    >
      <Box
        sx={{
          filter: 'blur(1.5px)',
          opacity: 0.55,
          pointerEvents: 'none',
        }}
      >
        {COMING_SOON_KEYS.map((key) => (
          <Box
            key={key}
            component="span"
            sx={{
              display: 'block',
              py: 1.15,
              px: 1.5,
              fontSize: '0.9375rem',
              fontWeight: 500,
              lineHeight: 1.35,
              color: brand.navy,
              textAlign: 'start',
            }}
          >
            {t(key)}
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <Typography
          component="span"
          sx={{
            fontSize: '0.875rem',
            fontWeight: 600,
            color: brand.blue,
            bgcolor: alpha(brand.background, 0.94),
            border: `1px solid ${alpha(brand.blue, 0.22)}`,
            borderRadius: 999,
            px: 1.5,
            py: 0.5,
            lineHeight: 1.3,
            boxShadow: `0 2px 12px ${alpha(brand.navy, 0.06)}`,
          }}
        >
          {t('nav.comingSoon')}
        </Typography>
      </Box>
    </Box>
  )
}

export function MarketingMegaMenu({
  revealed = true,
  exiting = false,
  onNavigate,
  skipEnterStagger = false,
  hidePrimaryLinks = false,
}: MarketingMegaMenuProps) {
  const { t } = useTranslation()
  const reveal = (index: number) => columnRevealSx(revealed, index, skipEnterStagger, exiting)

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { md: 'flex-start' },
        gap: { xs: 2.5, md: 4 },
        pt: { xs: 1, sm: 1.25 },
        width: '100%',
        minWidth: 0,
      }}
    >
      {!hidePrimaryLinks ? (
        <Box
          component="nav"
          sx={{
            flex: { md: '0 1 auto' },
            display: 'flex',
            flexDirection: 'column',
            gap: 0.25,
            minWidth: { md: 200 },
            order: { xs: 1, md: 1 },
            ...reveal(0),
          }}
        >
          {PRIMARY_LINKS.map((item) => (
            <MenuLinkItem key={item.key} item={item} onNavigate={onNavigate} />
          ))}
        </Box>
      ) : null}

      <Box
        component="nav"
        aria-label={t('nav.comingSoonSection')}
        sx={{
          flex: { md: '0 1 auto' },
          order: { xs: 2, md: 2 },
        }}
      >
        <ComingSoonMenuGroup
          revealed={revealed}
          exiting={exiting}
          skipEnterStagger={skipEnterStagger}
        />
      </Box>
    </Box>
  )
}