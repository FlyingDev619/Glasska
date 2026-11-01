import { Box, Divider, Typography } from '@mui/material'

export default function SecondaryCard(props: {
  cardTitle: string
  filterComponent: React.FunctionComponent
  bodyComponent: React.FunctionComponent
}) {
  const FilterComponent = props.filterComponent
  const BodyComponent = props.bodyComponent
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '12px',
        height: '100%',
        bgcolor: 'white'
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
        <Typography variant='h6' color='#101928'>
          {props.cardTitle}
        </Typography>
        <FilterComponent />
      </Box>
      <Divider />
      <BodyComponent />
    </Box>
  )
}
