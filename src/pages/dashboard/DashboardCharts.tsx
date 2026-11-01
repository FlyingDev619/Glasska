import { Grid, useMediaQuery, useTheme } from '@mui/material'

import SecondaryCard from '@/components/Card/SecondaryCard'
import TimeSelect from '@/components/TimeSelect'
import OverviewChart from '@/components/Chart/OverviewChart'
import SaleChart from '@/components/Chart/SaleChart'
import NotificationList from '@/components/List/NotificationList'
import OpportunityChart from '@/components/Chart/OpportunityChart'
import TotalChart from '@/components/Chart/TotalChart'

export default function DashboardCharts() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down(1000))

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <SecondaryCard cardTitle='Order Overview' filterComponent={TimeSelect} bodyComponent={OverviewChart} />
        </Grid>
        <Grid size={isMobile ? 12 : 6}>
          <SecondaryCard cardTitle='Territory Wise Sales' filterComponent={TimeSelect} bodyComponent={SaleChart} />
        </Grid>
        <Grid size={isMobile ? 12 : 6}>
          <SecondaryCard
            cardTitle='Recent Notifications'
            filterComponent={TimeSelect}
            bodyComponent={NotificationList}
          />
        </Grid>
        {/* <Grid size={isMobile ? 12 : 6}>
          <SecondaryCard
            cardTitle='Territory Wise Opportunity'
            filterComponent={TimeSelect}
            bodyComponent={OpportunityChart}
          />
        </Grid>
        <Grid size={isMobile ? 12 : 6}>
          <SecondaryCard cardTitle='Opportunities via Ca...' filterComponent={TimeSelect} bodyComponent={TotalChart} />
        </Grid> */}
      </Grid>
    </>
  )
}
