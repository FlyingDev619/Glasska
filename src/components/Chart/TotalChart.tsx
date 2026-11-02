import { Box, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import React, { useState } from 'react'
import ReactApexChart from 'react-apexcharts'
import type { ApexOptions } from 'apexcharts'

import Legend from './Legend'

export default function TotalChart() {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down(1288))
  const isMobile = useMediaQuery(theme.breakpoints.down(555))

  const [total, setTotal] = useState([
    { text: 'Not Specified', bgColor: '#FFF6ED', color: '#695D48', number: 2574 },
    { text: 'Welcome', bgColor: '#ECFDF3', color: '#47AF2A', number: 150 }
  ])

  const chartConfig = React.useMemo((): { series: number[]; options: ApexOptions } => {
    return {
      series: [2574, 150],
      options: {
        chart: {
          type: 'donut'
        },
        colors: ['#D0C094', '#47AF2A'],
        dataLabels: {
          enabled: false
        },
        labels: ['Not Specified', 'Welcome'],
        legend: {
          show: false
        },
        plotOptions: {
          pie: {
            dataLabels: {
              external: {
                show: false
              }
            },
            donut: {
              size: '68%',
              labels: {
                show: true,
                name: {
                  show: true,
                  fontSize: '14px',
                  fontWeight: 500,
                  fontFamily: 'Inter',
                  color: '#667085',
                  offsetY: 20,
                  formatter: function (_) {
                    return 'Total Opportunities'
                  }
                },
                value: {
                  show: true,
                  fontSize: '24px',
                  fontFamily: 'Inter',
                  color: '#101828',
                  offsetY: -20,
                  formatter: function (val) {
                    return String(val)
                  }
                },
                total: {
                  show: true,
                  label: 'Total',
                  formatter: function (w) {
                    return w.globals.seriesTotals.reduce((a: string, b: string) => {
                      return a + b
                    }, 0)
                  }
                }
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
        direction='row'
        sx={{
          justifyContent: isMobile ? 'center' : 'space-between',
          gap: isTablet ? 1 : '50px'
        }}
      >
        <Box sx={{ display: isMobile ? 'none' : 'flex', flexDirection: 'column', justifyContent: 'center', gap: 2 }}>
          {total.map(item => (
            <Legend key={item.text} text={item.text} bgColor={item.bgColor} color={item.color} number={item.number} />
          ))}
        </Box>
        <ReactApexChart options={chartConfig.options} series={chartConfig.series} type='donut' />
      </Stack>
    </Stack>
  )
}
