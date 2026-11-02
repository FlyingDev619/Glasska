import { alpha } from '@mui/material/styles'

declare module '@mui/material/Paper' {
  interface PaperPropsVariantOverrides {
    highlighted: true
  }
}

declare module '@mui/material/styles' {
  interface PaletteColor {
    50: string
    100: string
    200: string
    300: string
    400: string
    500: string
    600: string
    700: string
    800: string
    900: string
  }

  interface Palette {
    baseShadow: string
  }

  interface PaletteOptions {}
}

export const brand = {
  50: 'hsl(210, 100%, 95%)',
  100: 'hsl(210, 100%, 92%)',
  200: 'hsl(210, 100%, 80%)',
  300: 'hsl(210, 100%, 65%)',
  400: 'hsl(210, 98%, 48%)',
  500: 'hsl(210, 98%, 42%)',
  600: 'hsl(210, 98%, 55%)',
  700: 'hsl(210, 100%, 35%)',
  800: 'hsl(210, 100%, 16%)',
  900: 'hsl(210, 100%, 21%)'
}

export const grey = {
  50: 'hsl(220, 35%, 97%)',
  100: 'hsl(220, 30%, 94%)',
  200: 'hsl(220, 20%, 88%)',
  300: 'hsl(220, 20%, 80%)',
  400: 'hsl(220, 20%, 65%)',
  500: 'hsl(220, 20%, 42%)',
  600: 'hsl(220, 20%, 35%)',
  700: 'hsl(220, 20%, 25%)',
  800: 'hsl(220, 30%, 6%)',
  900: 'hsl(220, 35%, 3%)'
}

export const green = {
  50: 'hsl(120, 80%, 98%)',
  100: 'hsl(120, 75%, 94%)',
  200: 'hsl(120, 75%, 87%)',
  300: 'hsl(120, 61%, 77%)',
  400: 'hsl(120, 44%, 53%)',
  500: 'hsl(120, 59%, 30%)',
  600: 'hsl(120, 70%, 25%)',
  700: 'hsl(120, 75%, 16%)',
  800: 'hsl(120, 84%, 10%)',
  900: 'hsl(120, 87%, 6%)'
}

export const orange = {
  50: 'hsl(45, 100%, 97%)',
  100: 'hsl(45, 92%, 90%)',
  200: 'hsl(45, 94%, 80%)',
  300: 'hsl(45, 90%, 65%)',
  400: 'hsl(45, 90%, 40%)',
  500: 'hsl(45, 90%, 35%)',
  600: 'hsl(45, 91%, 25%)',
  700: 'hsl(45, 94%, 20%)',
  800: 'hsl(45, 95%, 16%)',
  900: 'hsl(45, 93%, 12%)'
}

export const red = {
  50: 'hsl(0, 100%, 97%)',
  100: 'hsl(0, 92%, 90%)',
  200: 'hsl(0, 94%, 80%)',
  300: 'hsl(0, 90%, 65%)',
  400: 'hsl(0, 90%, 40%)',
  500: 'hsl(0, 90%, 30%)',
  600: 'hsl(0, 91%, 25%)',
  700: 'hsl(0, 94%, 18%)',
  800: 'hsl(0, 95%, 12%)',
  900: 'hsl(0, 93%, 6%)'
}

export const color = {
  prime: '#28C5EE',
  green: '#47AF2A',
  grey: '#A1AEBC',
  orange: '#FC7138',
  white: 'white'
}

export const typo = {
  h5: '600 24px / 28px Inter',
  h6: '600 18px / 26px Inter',
  title1: '400 10px / 14px Inter',
  title2: '500 14px / 24px Inter',
  title3: '500 16px / 24px Inter',
  subtitle1: '500 14px / 20px Inter',
  subtitle2: '400 14px / 17px Inter',
  subheader1: '500 14px / 17px Inter',
  body1: '500 14px / 20px Inter',
  body2: '600 14px / 17px Inter',
  body3: '600 20px / 24px Inter',
  chip1: '500 12px / 17px Inter',
  chip2: '500 12px / 17px Inter',
  date: '600 14px / 20px Inter'
}

export const colorSchemes = {
  light: {
    palette: {
      primary: {
        main: '#081526'
      },
      secondary: {
        main: '#5B6581'
      },
      success: {
        main: '#47AF2A',
        light: '#47AF2A29'
      },
      info: {
        main: '#28C5EE',
        light: '#DCF6FC'
      },
      warning: {
        main: '#FC7138',
        light: '#FC713814'
      },
      error: {
        main: '#AC9B6D',
        light: '#D0C094',
        dark: '#695D48'
      },
      background: {
        default: '#F5F7F9',
        light: '#E4E7EC'
      },
      action: {
        hover: alpha(grey[600], 0.2),
        selected: alpha(grey[600], 0.3)
      },
      baseShadow: 'hsla(220, 30%, 5%, 0.7) 0px 4px 16px 0px, hsla(220, 25%, 10%, 0.8) 0px 8px 16px -5px'
    }
  }
}

export const typography = {
  fontFamily: 'Inter'
}
