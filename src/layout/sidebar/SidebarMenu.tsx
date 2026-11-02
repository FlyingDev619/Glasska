import { Stack } from '@mui/material'

import { SidebarMenuItems } from '@/constants'
import SidebarList from '@/components/List/SidebarList'
import Profile from '@/components/Profile'

export default function SidebarMenu() {
  return (
    <Stack
      sx={{
        justifyContent: 'flex-start',
        alignItems: 'center',
        spacing: '16px',
        width: '100%'
      }}
    >
      <SidebarList items={SidebarMenuItems} hasSubHeader={false} />
      <Profile />
    </Stack>
  )
}
