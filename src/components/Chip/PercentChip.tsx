import { Box, Chip, Typography } from '@mui/material'

import PercentChipSvg from '@/assets/svg/Icon-left.svg'

export default function PercentChip() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <Chip
        icon={<Box component='img' src={PercentChipSvg} />}
        label='5%'
        size='small'
        sx={{
          display: 'flex',
          gap: '2px',
          px: 0.5,
          bgcolor: '#E7F6EC',
          color: '#47AF2A'
        }}
      />
      <Typography variant='subtitle2' sx={{ color: '#47AF2A' }}>
        Healthy
      </Typography>
    </Box>
  )
}
