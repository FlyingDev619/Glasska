import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import { Avatar, Box, IconButton, Typography } from '@mui/material'
import PercentChip from '@/components/Chip/PercentChip'

export default function NotificationListItem(props: {
  avatarSvg: string
  name: string
  action: string
  account: string
  time: string
  hasProgress?: boolean
}) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2 }}>
      <Avatar src={props.avatarSvg} sx={{ width: '40px', height: '40px', bgcolor: '#F5F7F9' }} />
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 1
            }}
          >
            <Typography sx={{ font: '500 16px / 24px Inter' }}>{props.name}</Typography>{' '}
            <Typography sx={{ font: '500 16px / 24px Inter', color: '#A1AEBC' }}> {props.action} </Typography>{' '}
            <Typography sx={{ font: '500 16px / 24px Inter' }}>{props.account}</Typography>
          </Box>
          <Typography sx={{ font: '500 14px / 20px Inter', color: '#A1AEBC' }}>{props.time}</Typography>
        </Box>
        {props.hasProgress ? (
          <Box
            sx={theme => ({
              display: 'flex',
              flexDirection: 'row',
              gap: 2,
              [theme.breakpoints.down('sm')]: { flexDirection: 'column' }
            })}
          >
            <PercentChip chipLabel='●' label='On progress' bgColor='#FC713814' color='#FC7138' />
            <PercentChip chipLabel='●' label='Completed' bgColor='#47AF2A14' color='#47AF2A' />
          </Box>
        ) : null}
      </Box>

      <IconButton>
        <MoreHorizIcon />
      </IconButton>
    </Box>
  )
}
