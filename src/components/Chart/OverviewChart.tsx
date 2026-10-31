import React from 'react'
import ReactApexChart from 'react-apexcharts'
import type {
  ApexOptions,
  ApexAxisChartSeries,
  ApexNonAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexYAxis,
  ApexTooltip,
  ApexLegend,
  ApexDataLabels,
  ApexStroke,
  ApexFill,
  ApexMarkers,
  ApexTheme,
  ApexPlotOptions,
  ApexAnnotations,
  ApexGrid,
  ApexResponsive
} from 'apexcharts'

import './ToolTip.css'
import { Box, Divider } from '@mui/material'
import PrimaryChip from '@/components/Chip/PrimaryChip'

export default function OverviewChart() {
  const [state, setState] = React.useState({
    series: [
      {
        name: 'Overdue',
        data: [20, 15, 4, 7, 13, 7, 2, 20, 3, 7, 3, 12, 0, 20, 15, 4, 7, 13, 7, 2, 20, 3, 7, 3, 12]
      },
      {
        name: 'Completed',
        data: [9, 23, 5, 4, 3, 8, 11, 28, 14, 19, 17, 8, 0, 9, 23, 5, 4, 3, 8, 11, 28, 14, 19, 17, 8]
      },
      {
        name: 'Total Task',
        data: [29, 23, 10, 12, 16, 16, 13, 28, 13, 17, 18, 23, 0, 29, 23, 10, 12, 16, 16, 13, 28, 13, 17, 18, 23]
      }
    ],
    options: {
      chart: {
        type: 'bar',
        height: 356,
        stacked: true,
        toolbar: {
          show: false
        },
        zoom: {
          enabled: true
        }
      },
      colors: ['#28C5EE', '#47AF2A', '#D0C094'],
      dataLabels: {
        enabled: false
      },
      grid: {
        show: false
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              position: 'bottom',
              offsetX: -10,
              offsetY: 0
            }
          }
        }
      ],
      plotOptions: {
        bar: {
          horizontal: false,
          borderRadius: 6,
          borderRadiusApplication: 'end', // 'around', 'end'
          dataLabels: {
            total: {
              enabled: false
            }
          }
        }
      },
      tooltip: {
        enabled: true,
        shared: false,
        intersect: true,
        followCursor: true,

        custom: ({ series, dataPointIndex }) => {
          const items = [
            {
              label: 'total task',
              value: series[0][dataPointIndex],
              color: '#B8A66D',
              background: '#F8F5ED'
            },
            {
              label: 'completed',
              value: series[1][dataPointIndex],
              color: '#36A72D',
              background: '#E2F4DD'
            },
            {
              label: 'overdue',
              value: series[2][dataPointIndex],
              color: '#25B9DE',
              background: '#DDF6FC'
            }
          ]

          return `
      <div class="custom-chart-tooltip">
        ${items
          .map(
            item => `
          <div class="tooltip-item" style="background:${item.background}">
            <span class="tooltip-dot" style="background:${item.color}"></span>
            <span>${item.value} ${item.label}</span>
          </div>
        `
          )
          .join('')}
      </div>
    `
        }
      },
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
          ' ',
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec'
        ],
        labels: {
          style: {
            colors: '#A1AEBC',
            fontSize: '16px',
            fontFamily: 'Inter',
            fontWeight: 500,
            font: '500 16px / 24px Inter'
          }
        },
        axisBorder: {
          show: false
        },
        axisTicks: {
          show: false
        }
      },
      yaxis: {
        labels: {
          formatter: function (val: string) {
            return val
          },
          style: {
            colors: '#5B6581',
            fontSize: '14px',
            fontFamily: 'Inter',
            fontWeight: 500,
            font: '500 14px / 24px Inter'
          }
        }
      },
      legend: {
        show: false
      },
      fill: {
        opacity: 1
      }
    }
  })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2 }}>
      <Box sx={{ display: 'flex', flexDirection: 'row', gap: '16px' }}>
        <PrimaryChip text='Overdue' bgcolor='#DCF6FC' color='#28C5EE' />
        <PrimaryChip text='Completed' bgcolor='#47AF2A29' color='#47AF2A' />
        <PrimaryChip text='Total Task' bgcolor='#D0C09429' color='#AC9B6D' />
      </Box>
      <Divider variant='middle' sx={{ borderStyle: 'dashed' }} />
      <Box id='chart'>
        <ReactApexChart options={state.options} series={state.series} type='bar' height={356} />
      </Box>
    </Box>
  )
}
