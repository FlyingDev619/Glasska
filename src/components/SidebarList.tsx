import * as React from 'react'
import List from '@mui/material/List'
import ListSubheader from '@mui/material/ListSubheader'

import { SidebarItem } from '@/constants'

import { NavItem } from './core/NavItem'

export default function SidebarList(props: { items: SidebarItem[]; hasSubHeader: boolean }) {
  return (
    <List
      subheader={
        props.hasSubHeader ? (
          <ListSubheader sx={{ p: 1, font: '400 14px / 20px Inter', color: '#A1AEBC' }}>Integrations</ListSubheader>
        ) : null
      }
      disablePadding
      sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, width: '100%', px: 1.5 }}
    >
      {props.items.map(item => (
        <NavItem key={item.label} item={item} />
      ))}
    </List>
  )
}
