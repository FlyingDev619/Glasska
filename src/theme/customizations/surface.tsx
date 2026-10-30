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
        borderRadius: '12px',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        padding: '16px',
        border: '1px solid #252525'
      }
    }
  }
}
