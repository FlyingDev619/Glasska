import { Box, Divider } from '@mui/material'
import { SidebarNavItems, SidebarIntegrationItems } from '@/constants'
import SidebarList from '@/components/List/SidebarList'

export default function SidebarNav() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <SidebarList items={SidebarNavItems} hasSubHeader={false} />
      <Divider variant='middle' />
      <SidebarList items={SidebarIntegrationItems} hasSubHeader={true} />
    </Box>
  )
}
