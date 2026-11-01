import { Box, Typography, useMediaQuery, useTheme } from '@mui/material'

import DateCard from '@/components/Card/DateCard'

export default function DashboardHeader() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))
  return (
    <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <Typography variant='h5'>Welcome Irvan</Typography>
        <Typography variant='subtitle2'>
          It’s a sunny day today, {isMobile ? <br /> : null} ready to make money today? 😊
        </Typography>
      </Box>
      <DateCard />
    </Box>
  )
}
