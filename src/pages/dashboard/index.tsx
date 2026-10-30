import { Box, Button, Chip, Grid, Paper, Skeleton, Stack, Typography } from '@mui/material'

import { DashboardContainer } from './dashboard.style'
import DashboardHeader from './DashboardHeader'
import DashboardCards from './DashboardCards'

export default function Dashboard() {
  return (
    <DashboardContainer disableGutters>
      <DashboardHeader />
      <DashboardCards />
    </DashboardContainer>
  )
}
