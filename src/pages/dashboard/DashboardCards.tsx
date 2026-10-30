import { PrimaryCard } from '@/components/Card/PrimaryCard'

import { DashboardCardItems } from '@/constants/dashboard'
import { Box } from '@mui/material'

export default function DashboardCards() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2 }}>
      {DashboardCardItems.map((item, index) => (
        <PrimaryCard key={index} caption={item.caption} body={item.body} icon={item.icon} status={item.statusInfo} />
      ))}
    </Box>
  )
}
