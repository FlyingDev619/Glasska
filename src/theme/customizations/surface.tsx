import { Components, Theme } from '@mui/material'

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
        padding: '0px',
        border: '1px solid #E4E7EC',
        borderRadius: '16px',
        backgroundColor: '#F5F7F9'
      }
    }
  }
}
