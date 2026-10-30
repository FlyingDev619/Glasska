import { Box } from '@mui/material'

import Logo from '@/components/core/Logo'
import SidebarNav from './SidebarNav'

export default function SidebarMain() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
      <Logo />
      <SidebarNav />
    </Box>
  )
}
