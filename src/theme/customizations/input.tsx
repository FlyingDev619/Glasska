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
        borderRadius: '8px !important',
        border: '1px solid, #E4E7EC',
        p: 1,
        width: 'fit-content',
        height: 'fit-content',
        backgroundColor: 'white',
        color: '#5B6581',

        variants: []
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
          padding: 0,
          fontWeight: 500,
          fontSize: 12
        }
      })
    }
  },
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: 'white',
        '& .MuiCardHeader-avatar': {
          margin: 0
        }
      })
    }
  }
}
