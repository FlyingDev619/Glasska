import { Box } from '@mui/material'
import React from 'react'
import ReactApexChart from 'react-apexcharts'
import './OpportunityLegend.css'

export default function OpportunityChart() {
  // Using React.useMemo instead of useState because the data isn't changing
  const chartConfig = React.useMemo(() => {
    return {
      series: [2574, 525, 522, 123],
      options: {
        chart: {
          width: '100%',
          height: 'auto',
          type: 'pie'
        },
        colors: ['#28C5EE', '#47AF2A', '#695D48', '#D0C094'],
        dataLabels: {
          enabled: false
        },
        labels: ['All Territories', 'United States', 'Rest Of The World', 'Not Specified'],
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
    <Box sx={{ display: 'flex', flexDirection: 'column', p: 2, minHeight: '320px' }}>
      <ReactApexChart options={chartConfig.options} series={chartConfig.series} type='pie' />
    </Box>
  )
}
