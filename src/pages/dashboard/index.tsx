import { Box, Button, Chip, Grid, Paper, Skeleton, Stack, Typography } from '@mui/material'

import { DashboardContainer } from './dashboard.style'
import DashboardHeader from './DashboardHeader'
import DashboardCards from './DashboardCards'
import SecondaryCard from '@/components/Card/SecondaryCard'
import TimeSelect from '@/components/TimeSelect'
import OverviewChart from '@/components/Chart/OverviewChart'
import SaleChart from '@/components/Chart/SaleChart'

export default function Dashboard() {
  return (
    <DashboardContainer disableGutters>
      <DashboardHeader />
      <DashboardCards />
      <SecondaryCard cardTitle='Order Overview' filterComponent={TimeSelect} bodyComponent={OverviewChart} />
      <Grid container spacing={2}>
        <Grid size={6}>
          <SecondaryCard cardTitle='Territory Wise Sales' filterComponent={TimeSelect} bodyComponent={SaleChart} />
        </Grid>
      </Grid>
    </DashboardContainer>
  )
}
