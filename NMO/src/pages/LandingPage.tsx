import { Box } from '@mui/material'
import { MarketingHero } from '@/components/marketing/MarketingHero'
import { MarketingNavbar } from '@/components/marketing/MarketingNavbar'
import { MarketingOurWork } from '@/components/marketing/MarketingOurWork'
import { MarketingFaq } from '@/components/marketing/MarketingFaq'
import { MarketingServices } from '@/components/marketing/MarketingServices'
import { MarketingWhyChoose } from '@/components/marketing/MarketingWhyChoose'
import { PageEnterProvider } from '@/components/marketing/pageEnter'
import { brand } from '@/theme/brand'

export function LandingPage() {
  return (
    <PageEnterProvider>
      <Box
        sx={{
          width: '100%',
          flex: 1,
          minHeight: '100%',
          bgcolor: brand.background,
        }}
      >
        <MarketingNavbar />
        <MarketingHero />
        <MarketingWhyChoose />
        <MarketingOurWork />
        <MarketingServices />
        <MarketingFaq />
      </Box>
    </PageEnterProvider>
  )
}
