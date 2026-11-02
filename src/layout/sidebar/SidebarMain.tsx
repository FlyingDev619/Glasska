import { Stack } from '@mui/material'

import Logo from '@/components/Logo'
import SidebarNav from './SidebarNav'

export default function SidebarMain() {
  return (
    <Stack sx={{ justifyContent: 'flex-start', alignItems: 'center', width: '100%' }}>
      <Logo />
      <SidebarNav />
    </Stack>
  )
}
