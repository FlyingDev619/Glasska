import { Avatar, Card, CardHeader, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material'

import CalendarSvg from '@/assets/svg/Calender.svg'

export default function DateCard() {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'))
  
return (
    <Card sx={{ height: 'fit-content' }}>
      <CardHeader
        avatar={
          <IconButton sx={{ border: 0, p: 0 }}>
            <Avatar
              src={CalendarSvg}
              sx={theme => ({ p: 1, width: '36px', height: '36px', bgcolor: theme.palette.background.default })}
            />
          </IconButton>
        }
        title={!isTablet && <Typography variant='caption'>Today's Date</Typography>}
        subheader={
          !isTablet && (
            <Typography variant='body1' sx={{ width: '124px' }}>
              1st July, 2023
            </Typography>
          )
        }
        sx={{ display: 'flex', flexDirection: 'row', gap: isTablet ? 0 : 1, p: 1 }}
      />
    </Card>
  )
}
