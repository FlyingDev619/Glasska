import { Box, Chip, Typography } from '@mui/material'
import { NavLink } from 'react-router'

import { SidebarItem } from '@/constants'

export const NavItem = ({ item }: { item: SidebarItem }) => {
  return (
    <NavLink
      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', textDecoration: 'none' }}
      to={item.url}
    >
      <Box component='img' src={item.image} alt={item.label} sx={{ width: 20, height: 20 }} />
      <Typography variant='body1' sx={{ flexGrow: 1 }}>
        {item.label}
      </Typography>
      {item.chipCount && (
        <Chip
          label={item.chipCount}
          size='small'
          sx={{
            borderRadius: '10px',
            px: 0,
            width: 'fit-content',
            bgcolor: '#E4E7EC',
            font: '400 12px / 17px Inter',
            color: '#5B6581'
          }}
        />
      )}
    </NavLink>
  )
}
