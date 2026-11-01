import { Box, Chip, Typography } from '@mui/material'

export default function PercentChip(props: {
  icon?: string
  chipLabel: string
  label: string
  bgColor: string
  color: string
}) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <Chip
        icon={props.icon ? <Box component='img' src={props.icon} /> : null}
        label={props.chipLabel}
        size='small'
        sx={{
          display: 'flex',
          gap: '2px',
          px: 0.5,
          bgcolor: props.bgColor,
          color: props.color
        }}
      />
      <Typography variant='subtitle2' sx={{ color: props.color }}>
        {props.label}
      </Typography>
    </Box>
  )
}
