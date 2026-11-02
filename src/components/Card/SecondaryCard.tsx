import { Divider, Stack, Typography } from '@mui/material'
import TimeSelect from '@/components/TimeSelect'

import { grey } from '@/theme'

export default function SecondaryCard(props: { cardTitle: string; bodyComponent: React.FunctionComponent }) {
  const BodyComponent = props.bodyComponent

  return (
    <Stack
      direction='column'
      sx={{
        width: '100%',
        borderRadius: '12px',
        height: '100%',
        bgcolor: 'white'
      }}
    >
      <Stack direction='row' sx={{ justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
        <Typography variant='h6' sx={{ color: grey[900] }}>
          {props.cardTitle}
        </Typography>
        <TimeSelect />
      </Stack>
      <Divider />
      <BodyComponent />
    </Stack>
  )
}
