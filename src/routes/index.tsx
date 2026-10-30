import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'

import { routers } from '@/constants/routers'
import Layout from '@/layout'
import Dashboard from '@/pages/dashboard'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [{ path: routers.Dashboard, element: <Dashboard /> }]
  }
])

export default routes
