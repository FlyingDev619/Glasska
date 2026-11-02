import { Avatar, Card, Grid, Stack, Typography } from '@mui/material'

import { StatusType } from '@/constants/dashboard'
import PercentChip from '@/components/Chip/PercentChip'
import PercentChipSvg from '@/assets/svg/Icon-left.svg'

import { grey } from '@/theme'

export const PrimaryCard = (props: { caption: string; body: string; icon: string; status?: StatusType }) => {
  return (
    <Grid size={{ lg: 3, md: 6, xs: 12 }}>
      <Card
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 2,
          height: '100%'
        }}
      >
        <Stack spacing={1}>
          <Typography variant='subtitle1' sx={{ color: grey[600] }}>
            {props.caption}
          </Typography>
          <Typography variant='body2' sx={theme => ({ color: theme.palette.secondary.main })}>
            {props.body}
          </Typography>
          {props.status && (
            <PercentChip icon={PercentChipSvg} chipLabel='5%' label='Healthy' bgColor='#E7F6EC' color='#47AF2A' />
          )}
        </Stack>
        <Avatar
          src={props.icon}
          sx={theme => ({ p: '10px', width: '40px', height: '40px', bgcolor: theme.palette.background.paper })}
        />
      </Card>
    </Grid>
  )
}
