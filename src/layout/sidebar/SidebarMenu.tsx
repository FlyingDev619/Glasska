import { Box } from '@mui/material'

import { SidebarMenuItems } from '@/constants'
import SidebarList from '@/components/List/SidebarList'
import Profile from '@/components/Profile'

export default function SidebarMenu() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 2,
        width: '100%'
      }}
    >
      <SidebarList items={SidebarMenuItems} hasSubHeader={false} />
      <Profile />
    </Box>
  )
}
