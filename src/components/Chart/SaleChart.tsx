import { Stack } from '@mui/material'
import ReactApexChart from 'react-apexcharts'
import type { ApexOptions } from 'apexcharts'

export default function SaleChart() {
  const series = [
    {
      name: 'Actual',
      data: [
        {
          x: 'March',
          y: 60,
          goals: [
            {
              name: 'Expected',
              value: 59,
              strokeHeight: 5,
              strokeColor: '#28C5EE'
            }
          ]
        },
        {
          x: 'April',
          y: 33,
          goals: [
            {
              name: 'Expected',
              value: 32,
              strokeHeight: 5,
              strokeColor: '#28C5EE'
            }
          ]
        }
      ]
    }
  ]

  const options: ApexOptions = {
    chart: {
      height: 356,
      type: 'bar',
      toolbar: {
        show: false
      }
    },
    title: {
      text: 'Last synced 20 minutes ago',
      align: 'left',
      style: {
        fontSize: '14px',
        fontFamily: 'Inter',
        fontWeight: 400,
        color: '#475367'
      }
    },
    plotOptions: {
      bar: {
        columnWidth: '60%'
      }
    },
    colors: ['#A9E8F8'],
    dataLabels: {
      enabled: true,
      formatter: (val: number) => `${val}k`,
      style: {
        fontSize: '16px',
        fontFamily: 'Inter',
        fontWeight: 600,
        colors: ['#081526']
      }
    },
    grid: {
      show: true,
      borderColor: '#90A4AE',
      strokeDashArray: 5,
      xaxis: {
        lines: {
          show: false
        }
      },
      yaxis: {
        lines: {
          show: true
        }
      }
    },
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      labels: {
        style: {
          fontSize: '16px',
          fontFamily: 'Inter',
          fontWeight: 500,
          colors: ['#081526']
        }
      }
    },
    yaxis: {
      stepSize: 20,
      max: 80,
      labels: {
        formatter: (val: number) => `${val}k`,
        style: {
          fontSize: '14px',
          fontFamily: 'Inter',
          fontWeight: 500,
          colors: ['#5B6581']
        }
      }
    },
    legend: {
      show: false
    }
  }

  return (
    <Stack direction='column' sx={{ p: 2 }}>
      <ReactApexChart options={options} series={series} type='bar' height={356} />
    </Stack>
  )
}
