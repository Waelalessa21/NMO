import { brand } from '@/theme/brand'

export const NAV_BAR_RADIUS = 12
/** Shared corner radius for header controls (menu + CTA) — always use px, not theme units. */
export const NAV_CONTROL_RADIUS = 8
export const navControlBorderRadius = `${NAV_CONTROL_RADIUS}px`
/** @deprecated Use NAV_CONTROL_RADIUS / navControlBorderRadius for header buttons. */
export const NAV_BTN_RADIUS = NAV_CONTROL_RADIUS
/** @deprecated Use NAV_CONTROL_RADIUS / navControlBorderRadius for header buttons. */
export const NAV_CHIP_RADIUS = NAV_CONTROL_RADIUS

/** Vertical inset inside the pill (theme spacing units). */
export const NAV_SHELL_PADDING_Y = 1
/** Horizontal inset — slightly more room at rounded left/right edges. */
export const NAV_SHELL_PADDING_X = 1.75
export const NAV_MENU_ENTER_MS = 380
export const NAV_MENU_EXIT_MS = 280
/** @deprecated Use NAV_MENU_ENTER_MS for open transitions. */
export const NAV_MENU_TRANSITION_MS = NAV_MENU_ENTER_MS
export const NAV_MENU_EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)'
export const NAV_MENU_EASE_IN = 'cubic-bezier(0.4, 0, 0.2, 1)'

export const PILL_MAX_WIDTH = 920

export const navChipSx = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 0.75,
  px: { xs: 1, sm: 1.5 },
  height: 32,
  borderRadius: navControlBorderRadius,
  color: brand.navy,
  border: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: '0.8125rem',
  fontWeight: 500,
  lineHeight: 1,
  transition: 'background-color 0.2s ease',
  boxSizing: 'border-box',
} as const