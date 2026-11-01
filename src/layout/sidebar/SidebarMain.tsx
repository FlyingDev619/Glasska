import { Box, useMediaQuery, useTheme } from '@mui/material'

import Logo from '@/components/Logo'
import SidebarNav from './SidebarNav'

export default function SidebarMain() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center' }}>
      <Logo />
      <SidebarNav />
    </Box>
  )
}
