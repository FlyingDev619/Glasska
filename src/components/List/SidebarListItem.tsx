import { Box, Chip, Typography } from '@mui/material'
import { NavLink } from 'react-router'

import { SidebarItem } from '@/constants'

export const SidebarListItem = ({ item }: { item: SidebarItem }) => {
  return (
    <NavLink
      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', textDecoration: 'none' }}
      to={item.url}
    >
      <Box component='img' src={item.image} alt={item.label} sx={{ width: 20, height: 20 }} />
      <Typography variant='subtitle1' sx={{ flexGrow: 1, color: '#5B6581' }}>
        {item.label}
      </Typography>
      {item.chipCount && (
        <Chip
          label={item.chipCount}
          size='small'
          sx={{
            px: 1,
            bgcolor: '#E4E7EC',
            color: '#5B6581'
          }}
        />
      )}
    </NavLink>
  )
}
