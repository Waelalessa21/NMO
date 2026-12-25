import { Typography } from '@mui/material'
import { Reveal } from './Reveal'
import { ink, marker } from './tokens'

/** Big marker heading that wobbles into place. */
export function Heading({ id, children, rotate = -3 }: { id?: string; children: string; rotate?: number }) {
  return (
    <Reveal y={40} rotate={rotate * 2}>
      <Typography id={id} component="h2" sx={{ m: 0, fontFamily: marker, fontWeight: 900, fontSize: { xs: '3.2rem', md: '5.3rem' }, lineHeight: 1.2, color: ink, transform: `rotate(${rotate}deg)`, transformOrigin: '100% 50%' }}>
        {children}
      </Typography>
    </Reveal>
  )
}
