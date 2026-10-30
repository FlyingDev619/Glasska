import { Link } from '@mui/material'
import LogoImg from '@/assets/svg/logo.svg'

export default function Logo() {
  return (
    <Link href='/' sx={{ padding: '16px 52px' }}>
      <img src={LogoImg} alt='Logo' />
    </Link>
  )
  // <AppIcon name='logo' width='max-content' height='max-content' />
}
