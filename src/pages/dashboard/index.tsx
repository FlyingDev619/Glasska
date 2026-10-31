import { Box, Button, Chip, Grid, Paper, Skeleton, Stack, Typography } from '@mui/material'

import { DashboardContainer } from './dashboard.style'
import DashboardHeader from './DashboardHeader'
import DashboardCards from './DashboardCards'
import OverviewChart from '@/components/Chart/OverviewChart'
import SecondaryCard from '@/components/Card/SecondaryCard'
import TimeSelect from '@/components/TimeSelect'

export default function Dashboard() {
  return (
    <DashboardContainer disableGutters>
      <DashboardHeader />
      <DashboardCards />
      <SecondaryCard cardTitle='Order Overview' filterComponent={TimeSelect} bodyComponent={OverviewChart} />
    </DashboardContainer>
  )
}
