import { Link, useMediaQuery, useTheme } from '@mui/material'
import LogoImg from '@/assets/svg/logo.svg'
import LogoMobileImg from '@/assets/svg/logo-mobile.svg'

export default function Logo() {
  const theme = useTheme()
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <Link
      href='/'
      sx={theme => ({
        px: 6.5,
        py: 2,
        [theme.breakpoints.down('lg')]: { px: 1, width: '40px', height: '56px' }
      })}
    >
      <img src={!isTablet ? LogoImg : LogoMobileImg} alt='Logo' width='100%' height='100%' />
    </Link>
  )
}
