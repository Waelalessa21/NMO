import { Box } from '@mui/material'

export const NMO_LOGO_SRC = '/images/nmo.png'

type MarketingBrandMarkProps = {
  size?: number
  alt?: string
}

/** NMO wordmark icon from `/public/images/nmo.png` */
export function MarketingBrandMark({ size = 40, alt = '' }: MarketingBrandMarkProps) {
  return (
    <Box
      component="img"
      src={NMO_LOGO_SRC}
      alt={alt}
      width={size}
      height={size}
      loading="eager"
      decoding="async"
      sx={{
        width: size,
        height: size,
        objectFit: 'contain',
        display: 'block',
        flexShrink: 0,
      }}
    />
  )
}