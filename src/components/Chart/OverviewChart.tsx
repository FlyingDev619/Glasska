import ReactApexChart from 'react-apexcharts'
import type { ApexAxisChartSeries, ApexOptions } from 'apexcharts'
import { Box, Divider, Stack } from '@mui/material'

import PrimaryChip from '@/components/Chip/PrimaryChip'

import './ToolTip.css'

const series: ApexAxisChartSeries = [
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
]

const categories = [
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
]

const options: ApexOptions = {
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
      borderRadiusApplication: 'end',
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
    custom: ({ series: chartSeries, dataPointIndex }) => {
      const items = [
        {
          label: 'Total Task',
          value: chartSeries[2]?.[dataPointIndex] ?? 0,
          color: '#B8A66D',
          background: '#F8F5ED'
        },
        {
          label: 'Completed',
          value: chartSeries[1]?.[dataPointIndex] ?? 0,
          color: '#36A72D',
          background: '#E2F4DD'
        },
        {
          label: 'Overdue',
          value: chartSeries[0]?.[dataPointIndex] ?? 0,
          color: '#25B9DE',
          background: '#DDF6FC'
        }
      ]

      return `
        <div class="custom-chart-tooltip">
          ${items
            .map(
              item => `
                <div key=${item.label} class="tooltip-item" style="background:${item.background}">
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
    categories,
    labels: {
      style: {
        fontSize: '16px',
        fontFamily: 'Inter',
        fontWeight: 500,
        colors: '#A1AEBC'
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
      formatter: (val: number) => String(val),
      style: {
        fontSize: '14px',
        fontFamily: 'Inter',
        fontWeight: 500,
        colors: '#5B6581'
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

export default function OverviewChart() {
  return (
    <Stack direction='column' sx={{ gap: 2, p: 2 }}>
      <Stack
        direction='row'
        sx={{
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <PrimaryChip text='Overdue' bgcolor='#DCF6FC' color='#28C5EE' />
        <PrimaryChip text='Completed' bgcolor='#47AF2A29' color='#47AF2A' />
        <PrimaryChip text='Total Task' bgcolor='#D0C09429' color='#AC9B6D' />
      </Stack>

      <Divider variant='middle' sx={{ borderStyle: 'dashed' }} />

      <Box id='chart'>
        <ReactApexChart options={options} series={series} type='bar' height={356} />
      </Box>
    </Stack>
  )
}
