import { Box, Button, Typography } from '@mui/material'

import Avatar from '@/assets/avatar.png'

export default function Profile() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 1.5, px: 2, py: 3 }}>
      <Box component='img' src={Avatar} sx={{ width: '40px', height: '40px' }} />
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <Button variant='secondary' sx={{ p: 0, justifyContent: 'flex-start', textAlign: 'left' }}>
          Admin Manager
        </Button>
        <Typography variant='subtitle2' sx={{ flexGrow: 1 }}>
          admin1@glasska.com
        </Typography>
      </Box>
    </Box>
  )
}
