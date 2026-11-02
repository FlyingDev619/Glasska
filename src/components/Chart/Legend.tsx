import { Stack, Typography } from '@mui/material'

import PrimaryChip from '@/components/Chip/PrimaryChip'

export default function Legend(props: { text: string; bgColor: string; color: string; number: number }) {
  return (
    <Stack direction='column' sx={{ gap: '10px' }}>
      <PrimaryChip text={props.text} bgcolor={props.bgColor} color={props.color} />
      <Typography variant='body1' sx={{ marginLeft: 3 }}>
        {props.number}
      </Typography>
    </Stack>
  )
}
