import { Box, Button, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material'

import Avatar from '@/assets/avatar.png'

export default function Profile() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <Box
      sx={theme => ({
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 1.5,
        px: 2,
        py: 3,
        [theme.breakpoints.down('lg')]: { px: 0 }
      })}
    >
      <IconButton sx={{ p: 0 }}>
        <Box
          component='img'
          src={Avatar}
          sx={theme => ({
            width: '40px',
            height: '40px',
            [theme.breakpoints.down('lg')]: { width: '30px', height: '30px' }
          })}
        />
      </IconButton>
      {!isMobile && (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Button variant='secondary' sx={{ p: 0, justifyContent: 'flex-start', textAlign: 'left' }}>
            Admin Manager
          </Button>
          <Typography variant='subtitle2' sx={{ flexGrow: 1 }}>
            admin1@glasska.com
          </Typography>
        </Box>
      )}
    </Box>
  )
}
