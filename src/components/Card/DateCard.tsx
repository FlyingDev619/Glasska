import { Avatar, Card, CardHeader, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material'

import CalendarSvg from '@/assets/svg/Calender.svg'

export default function DateCard() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))
  return (
    <Card sx={{ height: 'fit-content' }}>
      <CardHeader
        avatar={
          <IconButton sx={{ p: 0 }}>
            <Avatar src={CalendarSvg} sx={{ p: 1, width: '36px', height: '36px', bgcolor: '#F5F7F9' }} />
          </IconButton>
        }
        title={isMobile ? null : <Typography variant='caption'>Today's Date</Typography>}
        subheader={
          isMobile ? null : (
            <Typography variant='body1' sx={{ width: '124px' }}>
              1st July, 2023
            </Typography>
          )
        }
        sx={{ display: 'flex', flexDirection: 'row', gap: isMobile ? 0 : 1, p: 1 }}
      />
    </Card>
  )
}
