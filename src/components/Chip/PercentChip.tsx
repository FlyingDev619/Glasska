import { Box, Chip, Stack, Typography } from '@mui/material'

export default function PercentChip(props: {
  icon?: string
  chipLabel: string
  label: string
  bgColor: string
  color: string
}) {
  return (
    <Stack direction='row' sx={{ alignItems: 'center', gap: '6px' }}>
      <Chip
        icon={props.icon ? <Box component='img' src={props.icon} /> : undefined}
        label={props.chipLabel}
        size='small'
        sx={{
          gap: '2.5px',
          px: 0.5,
          bgcolor: props.bgColor,
          color: props.color
        }}
      />
      <Typography variant='subtitle2' sx={{ color: props.color }}>
        {props.label}
      </Typography>
    </Stack>
  )
}
