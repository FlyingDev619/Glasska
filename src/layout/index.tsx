import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { Box, CircularProgress, Container } from '@mui/material'

import Sidebar from './sidebar'

export default function Layout() {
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
      <Container component='main' sx={{ py: 3 }}>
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
