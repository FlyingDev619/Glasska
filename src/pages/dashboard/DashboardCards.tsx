import { PrimaryCard } from '@/components/Card/PrimaryCard'

import { DashboardCardItems } from '@/constants/dashboard'
import { Grid } from '@mui/material'

export default function DashboardCards() {
  return (
    <Grid container spacing={2}>
      {DashboardCardItems.map((item, index) => (
        <PrimaryCard key={index} caption={item.caption} body={item.body} icon={item.icon} status={item.statusInfo} />
      ))}
    </Grid>
  )
}
