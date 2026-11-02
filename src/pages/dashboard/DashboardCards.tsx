import { Grid } from '@mui/material'

import { PrimaryCard } from '@/components/Card/PrimaryCard'
import { DashboardCardItems } from '@/constants/dashboard'

export default function DashboardCards() {
  return (
    <Grid container spacing={2}>
      {DashboardCardItems.map(item => (
        <PrimaryCard
          key={item.caption}
          caption={item.caption}
          body={item.body}
          icon={item.icon}
          status={item.statusInfo}
        />
      ))}
    </Grid>
  )
}
