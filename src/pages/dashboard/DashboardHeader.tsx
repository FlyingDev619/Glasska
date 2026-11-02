import { Stack, Typography } from '@mui/material'

import DateCard from '@/components/Card/DateCard'

export default function DashboardHeader() {
  return (
    <Stack
      direction='row'
      sx={{
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(255, 255, 255, 0.75)',
        '::backdrop': 'blur(12px)'
      }}
    >
      <Stack spacing='2px'>
        <Typography variant='h5'>Welcome Irvan</Typography>
        <Typography variant='subtitle2' sx={{ wordWrap: 'break-word' }}>
          It’s a sunny day today, ready to make money today? 😊
        </Typography>
      </Stack>
      <DateCard />
    </Stack>
  )
}
