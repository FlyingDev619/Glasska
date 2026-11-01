import { Box, Typography, useMediaQuery, useTheme } from '@mui/material'
import React from 'react'
import ReactApexChart from 'react-apexcharts'

import PrimaryChip from '@/components/Chip/PrimaryChip'

export default function TotalChart() {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down(1288))
  const isMobile = useMediaQuery(theme.breakpoints.down(555))

  const chartConfig = React.useMemo(() => {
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
                  formatter: function (val) {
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
                    return val
                  }
                },
                total: {
                  show: true,
                  label: 'Total',
                  formatter: function (w) {
                    return w.globals.seriesTotals.reduce((a, b) => {
                      return a + b
                    }, 0)
                  }
                }
              }
            }
          }
        },
        responsive: [
          {
            breakpoint: 300, // applies when viewport width < 768 px
            options: {
              width: 200
            }
          }
        ],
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
        <Box sx={{ display: isMobile ? 'none' : 'flex', flexDirection: 'column', justifyContent: 'center', gap: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <PrimaryChip text='All Territories' bgcolor='#FFF6ED' color='#695D48' />
            <Typography variant='body1' sx={{ marginLeft: 3 }}>
              2574
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <PrimaryChip text='United States' bgcolor='#47AF2A14' color='#47AF2A' />
            <Typography variant='body1' sx={{ marginLeft: 3 }}>
              150
            </Typography>
          </Box>
        </Box>
        <ReactApexChart options={chartConfig.options} series={chartConfig.series} type='donut' />
      </Box>
    </Box>
  )
}
