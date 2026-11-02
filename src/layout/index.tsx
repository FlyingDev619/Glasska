import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { Box, CircularProgress, Container, Stack, useMediaQuery, useTheme } from '@mui/material'

import Sidebar from './sidebar'

export default function Layout() {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <Stack direction='row' sx={theme => ({ minHeight: '100vh', backgroundColor: theme.palette.background.default })}>
      <Sidebar />
      <Container component='main' sx={{ width: isTablet ? 'calc(100% - 52px)' : 'calc(100% - 272px)', py: 3 }}>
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
    </Stack>
  )
}
