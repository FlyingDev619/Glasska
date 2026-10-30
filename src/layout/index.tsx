import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { Box, CircularProgress, Container } from '@mui/material'

import Sidebar from './sidebar'

export default function Layout() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'row', minHeight: '100vh' }}>
      <Sidebar />
      <Container component='main' sx={{ flex: 1, py: { xs: 4, md: 6 } }}>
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
