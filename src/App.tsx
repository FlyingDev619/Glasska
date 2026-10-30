import { RouterProvider } from 'react-router'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

import routes from './routes'
import { AppTheme } from './theme'

function App() {
  return (
    <AppTheme>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <RouterProvider router={routes} />
      </LocalizationProvider>
    </AppTheme>
  )
}

export default App
