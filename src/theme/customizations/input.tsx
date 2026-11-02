import { Components, Theme } from '@mui/material'
import { grey, typo } from '../themePrimitives'

export const inputCustomization: Components<Theme> = {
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
              color: grey[600]
            }
          },
          {
            props: {
              variant: 'caption'
            },
            style: {
              fontSize: '14px',
              lineHeight: '17px',
              fontWeight: 500,
              color: theme.palette.secondary.main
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
          border: '1px solid white !important',
          color: 'white'
        },
        variants: [
          {
            props: {
              variant: 'primary'
            },
            style: {
              borderColor: 'white',
              color: 'white'
            }
          },
          {
            props: {
              variant: 'secondary'
            },
            style: {
              font: typo.date,
              color: theme.palette.primary
            }
          }
        ]
      })
    }
  },
  MuiIconButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        p: 1,
        border: '1px solid #E4E7EC',
        borderRadius: '8px !important',
        width: 'fit-content',
        height: 'fit-content',
        backgroundColor: 'white',
        color: theme.palette.secondary.main
      })
    }
  },
  MuiSelect: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: '8px 12px',
        borderRadius: '8px',
        borderColor: '#E4E7EC',
        '& .MuiSelect-select': {
          padding: 0,
          backgroundColor: 'white',
          font: typo.body1,
          color: theme.palette.secondary.main
        }
      })
    }
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: '10px',
        height: '17px',
        font: '400 12px / 17px Inter',
        '& .MuiChip-icon': {
          margin: 0
        },
        '& .MuiChip-label': {
          padding: 0,
          fontSize: 12,
          fontWeight: 500
        }
      }
    }
  },
  MuiCard: {
    styleOverrides: {
      root: {
        backgroundColor: 'white',
        '& .MuiCardHeader-avatar': {
          margin: 0
        }
      }
    }
  }
}
