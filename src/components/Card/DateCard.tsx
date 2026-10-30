import { Avatar, Card, CardHeader, IconButton, Typography } from '@mui/material'

import CalendarSvg from '@/assets/svg/Calender.svg'

export const DateCard = () => (
  <Card>
    <CardHeader
      avatar={<Avatar src={CalendarSvg} sx={{ p: 1, width: '36px', height: '36px', bgcolor: '#F5F7F9' }} />}
      title={<Typography variant='caption'>Today's Date</Typography>}
      subheader={
        <Typography variant='body1' sx={{ width: '124px' }}>
          1st July, 2023
        </Typography>
      }
      sx={{ px: 1, py: '6px' }}
    />
  </Card>
)
