import { SidebarContainer } from './sidebar.style'
import SidebarMain from './SidebarMain'
import SidebarMenu from './SidebarMenu'

export default function Sidebar() {
  return (
    <SidebarContainer disableGutters>
      <SidebarMain />
      <SidebarMenu />
    </SidebarContainer>
  )
}
