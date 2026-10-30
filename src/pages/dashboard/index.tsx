import { Box, Button, Chip, Grid, Paper, Skeleton, Stack, Typography } from '@mui/material'
import { Link } from 'react-router'

export default function Dashboard() {
  return (
    <Stack sx={{ gap: { xs: 8, md: 10 } }}>
      <Stack sx={{ alignItems: 'center', textAlign: 'center', gap: 3, pt: { md: 4 } }}>
        <Chip label='1:1 mentoring for tech careers' color='primary' variant='outlined' />
        <Typography variant='h2' component='h1' sx={{ fontWeight: 800, maxWidth: 760, fontSize: { xs: 36, md: 56 } }}>
          Learn faster with a mentor who has done it before
        </Typography>
        <Typography variant='h6' color='text.secondary' sx={{ maxWidth: 600, fontWeight: 400 }}>
          Book focused sessions with engineers, designers and managers to review your work, prepare for interviews or
          plan your next step.
        </Typography>
      </Stack>
    </Stack>
  )
}
