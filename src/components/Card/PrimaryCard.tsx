import { Avatar, Box, Card, CardHeader, Grid, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material'

import { StatusType } from '@/constants/dashboard'
import PercentChip from '@/components/Chip/PercentChip'
import PercentChipSvg from '@/assets/svg/Icon-left.svg'

export const PrimaryCard = (props: { caption: string; body: string; icon: string; status?: StatusType }) => {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down(1000))
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <Grid size={isMobile ? 12 : isTablet ? 6 : 3}>
      <Card
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 2,
          width: '100%',
          height: '100%'
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant='subtitle1' sx={{ color: '#475367' }}>
            {props.caption}
          </Typography>
          <Typography variant='body2' sx={{ color: '#5B6581' }}>
            {props.body}
          </Typography>
          {props.status ? (
            <PercentChip icon={PercentChipSvg} chipLabel='5%' label='Healthy' bgColor=' ' color='#47AF2A' />
          ) : (
            <Box sx={{ color: 'white' }}>.</Box>
          )}
        </Box>
        <Avatar src={props.icon} sx={{ p: 1, width: '40px', height: '40px', bgcolor: '#F5F7F9' }} />
      </Card>
    </Grid>
  )
}
