import { Container, styled } from '@mui/material'

export const SidebarContainer = styled(Container)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'center',
  position: 'sticky',
  top: 0,
  margin: 0,
  borderRight: 1,
  borderStyle: 'solid',
  borderColor: '#E4E7EC',
  height: '100vh',
  minWidth: '272px',
  maxWidth: '272px !important',
  backgroundColor: 'white',
  [theme.breakpoints.down('lg')]: { minWidth: '52px', width: 'fit-content' }
}))
