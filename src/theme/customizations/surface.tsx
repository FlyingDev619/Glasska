import { Components, Theme } from '@mui/material'

import { color } from '../themePrimitives'

export const surfaceCustomization: Components<Theme> = {
  MuiContainer: {
    styleOverrides: {
      root: {
        maxWidth: '1440px !important'
      }
    }
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: '20px',
        backgroundColor: '#F5F7F9',
        padding: '0px',
        border: '1px solid #E4E7EC'
      }
    }
  }
}
