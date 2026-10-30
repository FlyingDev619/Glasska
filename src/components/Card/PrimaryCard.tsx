import { Avatar, Box, Card, CardHeader, IconButton, Typography } from '@mui/material'

import { StatusType } from '@/constants/dashboard'
import PercentChip from '../Chip/PercentChip'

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
        <Typography variant='body1'>{props.caption}</Typography>
        <Typography variant='subtitle1'>{props.body}</Typography>
        {props.status ? <PercentChip /> : <></>}
      </Box>
      <Avatar src={props.icon} sx={{ p: 1, width: '40px', height: '40px', bgcolor: '#F5F7F9' }} />
    </Card>
  )
}
