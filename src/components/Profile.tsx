import { Box, Button, IconButton, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'

import Avatar from '@/assets/avatar.png'

export default function Profile() {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <Stack
      direction='row'
      sx={{
        alignItems: 'center',
        gap: 1.5,
        px: isTablet ? 0 : 2,
        py: 3
      }}
    >
      <IconButton sx={{ p: 0 }}>
        <Box
          component='img'
          src={Avatar}
          alt='Avatar'
          sx={{
            width: isTablet ? '30px' : '40px',
            height: isTablet ? '30px' : '40px'
          }}
        />
      </IconButton>
      {!isTablet && (
        <Stack sx={{ display: 'flex', flexDirection: 'column' }}>
          <Button sx={{ p: 0, justifyContent: 'flex-start', textAlign: 'left' }}>Admin Manager</Button>
          <Typography variant='subtitle2' sx={{ flexGrow: 1 }}>
            admin1@glasska.com
          </Typography>
        </Stack>
      )}
    </Stack>
  )
}
