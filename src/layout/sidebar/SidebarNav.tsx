import { Divider, Stack } from '@mui/material'
import { SidebarNavItems, SidebarIntegrationItems } from '@/constants'
import SidebarList from '@/components/List/SidebarList'

export default function SidebarNav() {
  return (
    <Stack direction='column' spacing='12px' sx={{ width: '100%' }}>
      <SidebarList items={SidebarNavItems} hasSubHeader={false} />
      <Divider variant='middle' />
      <SidebarList items={SidebarIntegrationItems} hasSubHeader={true} />
    </Stack>
  )
}
