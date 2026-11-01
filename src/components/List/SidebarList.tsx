import * as React from 'react'
import List from '@mui/material/List'
import ListSubheader from '@mui/material/ListSubheader'

import { SidebarItem } from '@/constants'
import { SidebarListItem } from './SidebarListItem'
import { useTheme } from '@emotion/react'
import { useMediaQuery } from '@mui/material'

export default function SidebarList(props: { items: SidebarItem[]; hasSubHeader: boolean }) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <List
      disablePadding
      subheader={
        props.hasSubHeader &&
        !isMobile && (
          <ListSubheader sx={{ p: 1, font: '400 14px / 20px Inter', color: '#A1AEBC' }}>Integrations</ListSubheader>
        )
      }
      sx={theme => ({
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        width: '100%',
        px: 1.5,
        [theme.breakpoints.down('lg')]: { px: 0 }
      })}
    >
      {props.items.map(item => (
        <SidebarListItem key={item.label} item={item} />
      ))}
    </List>
  )
}
