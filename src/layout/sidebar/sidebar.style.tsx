import { Container, styled } from '@mui/material'

export const SidebarContainer = styled(Container)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'center',
  margin: 0,
  borderRight: 1,
  borderStyle: 'solid',
  borderColor: '#E4E7EC',
  width: '272px',
  backgroundColor: 'white'
}))
