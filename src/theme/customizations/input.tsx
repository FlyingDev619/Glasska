import { Components, Theme } from '@mui/material'
import { color } from '../themePrimitives'

export const inputCustomization: Components<Theme> = {
  MuiButtonBase: {
    styleOverrides: {
      root: {
        transition: '0.3s !important',
        ':hover': {
          opacity: '0.8'
        }
      }
    }
  },
  MuiButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        height: 'fit-content !important',
        textTransform: 'none',
        '&.Mui-disabled': {
          color: 'white',
          border: '1px solid white !important'
        },
        variants: [
          {
            props: {
              variant: 'primary'
            },
            style: {
              color: 'white',
              borderColor: 'white'
            }
          },
          {
            props: {
              variant: 'secondary'
            },
            style: {
              color: '#081526',
              font: '600 14px / 20px Inter'
            }
          }
        ]
      })
    }
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        borderRadius: '1000px !important',
        border: 'none !important',
        padding: '8px',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        width: 'fit-content',
        height: 'fit-content',
        color: 'white',
        variants: [
          {
            props: {
              color: 'primary'
            },
            style: {
              border: '1.5px solid #fff !important',
              borderRadius: '6px !important',
              backgroundColor: 'transparent'
            }
          },
          {
            props: {
              size: 'small'
            },
            style: {
              padding: '12px',
              borderRadius: '0px !important',
              border: '1.5px solid white !important',
              backgroundColor: 'transparent',
              ':hover': {
                opacity: 0.7,
                backgroundColor: '#252525'
              }
            }
          }
        ]
      }
    }
  },
  MuiTypography: {
    styleOverrides: {
      root: ({ theme }) => ({
        textAlign: 'left',
        variants: [
          {
            props: { color: 'primary' },
            style: {
              color: 'white'
            }
          },
          {
            props: {
              color: 'secondary'
            },
            style: {
              color: '#797979'
            }
          },
          {
            props: { color: 'info' },
            style: {
              color: color.prime,
              textShadow: '0px 4px 24px rgba(255, 159, 95, 0.66)'
            }
          },
          {
            props: {
              variant: 'h1'
            },
            style: {
              textTransform: 'uppercase',
              fontFamily: 'Anton',
              fontSize: '110px',
              fontWeight: 400,
              [theme.breakpoints.down('lg')]: {
                fontSize: '80px'
              },
              [theme.breakpoints.down('md')]: {
                fontSize: '50px'
              }
            }
          },
          {
            props: {
              variant: 'h2'
            },
            style: {
              textAlign: 'center',
              fontFamily: 'Anton',
              fontSize: '150px',
              fontWeight: '400',
              lineHeight: 'normal',
              textTransform: 'uppercase',
              backgroundClip: 'text !important',
              WebkitBackgroundClip: 'text !important',
              WebkitTextStroke: '2px transparent',
              background: '-webkit-linear-gradient(-72deg, #767676, #0D0D0D00)',
              color: '#0D0D0D',
              [theme.breakpoints.down('lg')]: {
                fontSize: '100px'
              },
              [theme.breakpoints.down('md')]: {
                fontSize: '50px'
              }
            }
          },
          {
            props: {
              variant: 'h3'
            },
            style: {
              fontFamily: 'Caesar Dressing',
              fontSize: '64px',
              fontWeight: 400,
              lineHeight: 'normal',
              textTransform: 'uppercase',
              textAlign: 'center',
              [theme.breakpoints.down('lg')]: {
                fontSize: '32px'
              }
            }
          },
          {
            props: {
              variant: 'subtitle1'
            },
            style: {
              fontSize: '20px',
              lineHeight: '24px',
              fontWeight: 600
            }
          },
          {
            props: {
              variant: 'subtitle2'
            },
            style: {
              fontSize: '12px',
              fontWeight: 400,
              lineHeight: '17px',
              color: '#47AF2A'
            }
          },
          {
            props: {
              variant: 'caption'
            },
            style: {
              fontSize: '10px',
              fontWeight: 400,
              lineHeight: '14px',
              color: '#5B6581'
            }
          },
          {
            props: {
              variant: 'body1'
            },
            style: {
              fontSize: '14px',
              fontWeight: 500,
              lineHeight: '20px',
              color: '#5B6581'
            }
          },
          {
            props: {
              variant: 'body2'
            },
            style: {
              fontSize: '14px',
              fontWeight: 600,
              lineHeight: '20px',
              color: '#081526'
            }
          }
        ]
      })
    }
  },
  MuiChip: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: '10px',
        height: '17px',
        font: '400 12px / 17px Inter',
        '& .MuiChip-icon': {
          margin: 0
        },
        '& .MuiChip-label': {
          padding: 0
        }
      })
    }
  }
}
