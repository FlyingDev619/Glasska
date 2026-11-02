import List from '@mui/material/List'
import ListSubheader from '@mui/material/ListSubheader'
import { useMediaQuery, useTheme } from '@mui/material'

import { SidebarItem } from '@/constants'
import { SidebarListItem } from './SidebarListItem'
import { typo, color } from '@/theme'

export default function SidebarList(props: { items: SidebarItem[]; hasSubHeader: boolean }) {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <List
      disablePadding
      subheader={
        props.hasSubHeader &&
        !isTablet && (
          <ListSubheader sx={{ p: 1, width: '100%', bgcolor: 'white', font: typo.subtitle1, color: color.grey }}>
            Integrations
          </ListSubheader>
        )
      }
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        px: isTablet ? 0 : 1.5,
        width: '100%'
      }}
    >
      {props.items.map(item => (
        <SidebarListItem key={item.label} item={item} />
      ))}
    </List>
  )
}
