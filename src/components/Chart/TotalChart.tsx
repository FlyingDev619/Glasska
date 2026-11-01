import { Box } from '@mui/material'
import React from 'react'
import ReactApexChart from 'react-apexcharts'
import './TotalLegend.css'

export default function TotalChart() {
  // Using React.useMemo instead of useState because the data isn't changing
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
          show: true,
          position: 'left',
          markers: {
            width: 0, // Hide native marker
            height: 0,
            size: 0
          },
          itemMargin: {
            vertical: 32
          },
          formatter: function (seriesName, opts) {
            // Extract the exact value and color for this slice
            const value = opts.w.globals.series[opts.seriesIndex]
            const color = opts.w.globals.colors[opts.seriesIndex]

            // Helper function to convert hex to rgba for the pill background
            const hexToRgba = (hex, alpha = 0.15) => {
              const r = parseInt(hex.slice(1, 3), 16)
              const g = parseInt(hex.slice(3, 5), 16)
              const b = parseInt(hex.slice(5, 7), 16)
              return `rgba(${r}, ${g}, ${b}, ${alpha})`
            }

            const bgColor = hexToRgba(color, 0.12)

            // Return custom HTML structure
            return `
              <div class="custom-legend-container">
                <div class="legend-pill" style="background-color: ${bgColor}; color: ${color};">
                  <span class="legend-dot" style="background-color: ${color};"></span>
                  ${seriesName}
                </div>
                <div class="legend-value">${value.toLocaleString()}</div>
              </div>
            `
          }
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
        title: {
          text: 'Last synced 20 minutes ago',
          style: {
            fontSize: 14,
            fontFamily: 'Inter',
            fontWeight: 400,
            color: '#475367'
          }
        },
        tooltip: {
          show: false
        }
      }
    }
  }, [])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', p: 2 }}>
      <ReactApexChart options={chartConfig.options} series={chartConfig.series} type='donut' />
    </Box>
  )
}
