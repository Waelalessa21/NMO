import { brand } from '@/theme/brand'

export const ink = '#1F1F1F'
export const muted = '#7C7C7C'
export const blue = brand.blue
export const blueSoft = '#E9EBFF'
/** WhatsApp chat for every تواصل / contact action. Local 0549980445 → +966. */
export const whatsapp = 'https://wa.me/966549980445'
/** Display face for the big hand-drawn headings: the app font (Graphik Arabic), set heavy where used. */
export const marker = 'inherit'
export const paperShadow = '0 24px 40px -16px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08), 0 0 0 0.5px rgba(0,0,0,0.1)'

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
