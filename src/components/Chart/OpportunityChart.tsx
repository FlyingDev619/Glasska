import { Box, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import React, { useState } from 'react'
import ReactApexChart from 'react-apexcharts'
import type { ApexOptions } from 'apexcharts'

import Legend from './Legend'

export default function OpportunityChart() {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down(1288))
  const isMobile = useMediaQuery(theme.breakpoints.down(555))

  const [opportunity, setOpportunity] = useState([
    { text: 'All Territories', bgColor: '#DCF6FC', color: '#28C5EE', number: 2574 },
    { text: 'United States', bgColor: '#47AF2A14', color: '#47AF2A', number: 525 },
    { text: 'Rest Of The World', bgColor: '#695D4814', color: '#695D48', number: 522 },
    { text: 'Not Specified', bgColor: '#D0C09414', color: '#D0C094', number: 123 }
  ])

  const chartConfig = React.useMemo((): { series: number[]; options: ApexOptions } => {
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
          enabled: false
        }
      }
    }
  }, [])

  return (
    <Stack direction='column' sx={{ gap: 2, p: 2 }}>
      <Typography variant='subtitle2'>Last synced 20 minutes ago</Typography>
      <Stack
        direction={'row'}
        sx={{
          justifyContent: isMobile ? 'center' : 'space-between',
          gap: isTablet ? '8px' : '50px'
        }}
      >
        <Box sx={{ display: isMobile ? 'none' : 'flex', flexDirection: 'column', gap: 2 }}>
          {opportunity.map(item => (
            <Legend key={item.text} text={item.text} bgColor={item.bgColor} color={item.color} number={item.number} />
          ))}
        </Box>
        <ReactApexChart options={chartConfig.options} series={chartConfig.series} type='pie' />
      </Stack>
    </Stack>
  )
}
