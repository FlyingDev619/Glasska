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
  MuiSelect: {
    styleOverrides: {
      root: ({}) => ({
        borderRadius: '8px',
        borderColor: '#E4E7EC',
        padding: '8px 12px',
        '& .MuiSelect-select': {
          padding: 0,
          backgroundColor: 'white',
          font: '500 14px / 20px Inter',
          color: '#5B6581'
        }
      })
    }
  },
  MuiTypography: {
    styleOverrides: {
      root: ({ theme }) => ({
        textAlign: 'left',
        variants: [
          {
            props: {
              variant: 'h5'
            },
            style: {
              fontSize: '24px',
              lineHeight: '28px',
              fontWeight: 600
            }
          },
          {
            props: {
              variant: 'h6'
            },
            style: {
              fontSize: '18px',
              lineHeight: '26px',
              fontWeight: 600
            }
          },
          {
            props: {
              variant: 'subtitle1'
            },
            style: {
              fontSize: '14px',
              lineHeight: '20px',
              fontWeight: 400
            }
          },
          {
            props: {
              variant: 'subtitle2'
            },
            style: {
              fontSize: '14px',
              lineHeight: '17px',
              fontWeight: 400,
              color: '#475367'
            }
          },
          {
            props: {
              variant: 'subheader1'
            },
            style: {
              fontSize: '14px',
              lineHeight: '17px',
              fontWeight: 500
            }
          },
          {
            props: {
              variant: 'body1'
            },
            style: {
              fontSize: '14px',
              lineHeight: '20px',
              fontWeight: 500
            }
          },
          {
            props: {
              variant: 'body2'
            },
            style: {
              fontSize: '20px',
              lineHeight: '24px',
              fontWeight: 600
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
  },
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: 'white'
      })
    }
  }
}
