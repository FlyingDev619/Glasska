import { Avatar, Box, Card, CardHeader, IconButton, Typography } from '@mui/material'

import { StatusType } from '@/constants/dashboard'
import PercentChip from '@/components/Chip/PercentChip'
import PercentChipSvg from '@/assets/svg/Icon-left.svg'

export const PrimaryCard = (props: { caption: string; body: string; icon: string; status?: StatusType }) => {
  return (
    <Card
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        p: 2,
        width: 'calc(100% - 16px * 5)'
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
  )
}
