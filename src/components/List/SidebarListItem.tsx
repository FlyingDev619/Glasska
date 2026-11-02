import { Box, Chip, Typography, useMediaQuery, useTheme } from '@mui/material'
import { NavLink } from 'react-router'

import { SidebarItem } from '@/constants'

export const SidebarListItem = ({ item }: { item: SidebarItem }) => {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <NavLink
      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', textDecoration: 'none' }}
      to={item.url}
    >
      <Box component='img' src={item.image} alt={item.label} sx={{ width: 20, height: 20 }} />
      {!isTablet && (
        <Typography variant='subtitle1' sx={theme => ({ flexGrow: 1, color: theme.palette.secondary.main })}>
          {item.label}
        </Typography>
      )}
      {!isTablet && item.chipCount && (
        <Chip
          label={item.chipCount}
          size='small'
          sx={theme => ({
            px: 1,
            bgcolor: theme.palette.background.paper,
            color: theme.palette.secondary.main
          })}
        />
      )}
    </NavLink>
  )
}
