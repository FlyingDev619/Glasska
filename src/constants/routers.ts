import { SidebarNameType } from './sidebar'

export const routers: { [key in SidebarNameType]: string } = {
  Dashboard: '/',
  'Order Management': '/order',
  Schedule: '/schedule',
  'Customer Management': '/customer',
  Employee: '/employee',
  Notifications: '/notifications',
  'Google Drive': '/google',
  Paypal: '/paypal',
  Settings: '',
  'Help Center': '',
  'Refer family & friends': ''
}
