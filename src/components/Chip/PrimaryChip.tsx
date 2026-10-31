import { Box, Chip, Typography } from '@mui/material'

export default function PrimaryChip(props: { text: string; bgcolor: string; color: string }) {
  return (
    <Chip
      label={'● ' + props.text}
      size='small'
      sx={{
        display: 'flex',
        gap: '6px',
        px: 1.5,
        py: 0.5,
        height: '28px',
        bgcolor: props.bgcolor,
        font: '500 14px / 20px Inter',
        color: props.color
      }}
    />
  )
}
