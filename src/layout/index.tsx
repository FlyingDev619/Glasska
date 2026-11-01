import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { Box, CircularProgress, Container, useMediaQuery, useTheme } from '@mui/material'

import Sidebar from './sidebar'

export default function Layout() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        minHeight: '100vh',
        backgroundColor: '#F5F7F9'
      }}
    >
      <Sidebar />
      <Container component='main' sx={{ width: isMobile ? 'calc(100% - 52px)' : 'calc(100% - 272px)', py: 3 }}>
        <Suspense
          fallback={
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
              <CircularProgress />
            </Box>
          }
        >
          <Outlet />
        </Suspense>
      </Container>
    </Box>
  )
}
