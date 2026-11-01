import { Box, Typography, useMediaQuery, useTheme } from '@mui/material'
import React from 'react'
import ReactApexChart from 'react-apexcharts'

import PrimaryChip from '@/components/Chip/PrimaryChip'

export default function OpportunityChart() {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down(1288))
  const isMobile = useMediaQuery(theme.breakpoints.down(555))

  const chartConfig = React.useMemo(() => {
    return {
      series: [123, 522, 525, 2574],
      options: {
        chart: {
          width: '100%',
          height: 'auto',
          type: 'pie'
        },
        colors: ['#D0C094', '#695D48', '#47AF2A', '#28C5EE'],
        dataLabels: {
          enabled: false
        },
        labels: ['Not Specified', 'Rest Of The World', 'United States', 'All Territories'],
        legend: {
          show: false
        },
        plotOptions: {
          pie: {
            dataLabels: {
              external: {
                show: false
              }
            }
          }
        },
        tooltip: {
          show: false
        }
      }
    }
  }, [])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2 }}>
      <Typography variant='subtitle2'>Last synced 20 minutes ago</Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: isMobile ? 'center' : 'space-between',
          gap: isTablet ? 1 : '50px'
        }}
      >
        <Box sx={{ display: isMobile ? 'none' : 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <PrimaryChip text='All Territories' bgcolor='#DCF6FC' color='#28C5EE' />
            <Typography variant='body1' sx={{ marginLeft: 3 }}>
              2574
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <PrimaryChip text='United States' bgcolor='#47AF2A14' color='#47AF2A' />
            <Typography variant='body1' sx={{ marginLeft: 3 }}>
              525
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <PrimaryChip text='Rest Of The World' bgcolor='#695D4814' color='#695D48' />
            <Typography variant='body1' sx={{ marginLeft: 3 }}>
              522
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <PrimaryChip text='Not Specified' bgcolor='#D0C09414' color='#D0C094' />
            <Typography variant='body1' sx={{ marginLeft: 3 }}>
              123
            </Typography>
          </Box>
        </Box>
        <ReactApexChart options={chartConfig.options} series={chartConfig.series} type='pie' />
      </Box>
    </Box>
  )
}
