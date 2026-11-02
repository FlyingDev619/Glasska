import { Grid } from '@mui/material'

import SecondaryCard from '@/components/Card/SecondaryCard'
import OverviewChart from '@/components/Chart/OverviewChart'
import SaleChart from '@/components/Chart/SaleChart'
import NotificationList from '@/components/List/NotificationList'
import OpportunityChart from '@/components/Chart/OpportunityChart'
import TotalChart from '@/components/Chart/TotalChart'

export default function DashboardCharts() {
  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <SecondaryCard cardTitle='Order Overview' bodyComponent={OverviewChart} />
      </Grid>
      <Grid size={{ lg: 6, xs: 12 }}>
        <SecondaryCard cardTitle='Territory Wise Sales' bodyComponent={SaleChart} />
      </Grid>
      <Grid size={{ lg: 6, xs: 12 }}>
        <SecondaryCard cardTitle='Recent Notifications' bodyComponent={NotificationList} />
      </Grid>
      <Grid size={{ lg: 6, xs: 12 }}>
        <SecondaryCard cardTitle='Territory Wise Opportunity' bodyComponent={OpportunityChart} />
      </Grid>
      <Grid size={{ lg: 6, xs: 12 }}>
        <SecondaryCard cardTitle='Opportunities via Ca...' bodyComponent={TotalChart} />
      </Grid>
    </Grid>
  )
}
