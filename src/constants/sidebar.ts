import { routers } from './routers'

import DashboardSvg from '@/assets/svg/Chart.svg'
import OrderSVg from '@/assets/svg/EditSquare.svg'
import ScheduleSvg from '@/assets/svg/Calender.svg'
import CustomerSvg from '@/assets/svg/Group3.svg'
import EmployeeSvg from '@/assets/svg/Group2.svg'
import NotificationSvg from '@/assets/svg/Notification.svg'
import GoogleSvg from '@/assets/svg/google.svg'
import PaypalSvg from '@/assets/svg/paypal.svg'
import SettingSvg from '@/assets/svg/Setting.svg'
import HelpCenterSvg from '@/assets/svg/Headphone.svg'
import ReferSvg from '@/assets/svg/Gift.svg'

const SIDEBAR_NAV = [
  'Dashboard',
  'Order Management',
  'Schedule',
  'Customer Management',
  'Employee',
  'Notifications',
  'Google Drive',
  'Paypal',
  'Settings',
  'Help Center',
  'Refer family & friends'
] as const

export type SidebarNameType = (typeof SIDEBAR_NAV)[number]

export interface SidebarItem {
  image: string
  label: SidebarNameType
  url: string
  chipCount?: number
}

export const SidebarNavItems: SidebarItem[] = [
  {
    image: DashboardSvg,
    label: 'Dashboard',
    url: routers.Dashboard
  },
  {
    image: OrderSVg,
    label: 'Order Management',
    url: routers['Order Management'],
    chipCount: 6
  },
  {
    image: ScheduleSvg,
    label: 'Schedule',
    url: routers.Schedule
  },
  {
    image: CustomerSvg,
    label: 'Customer Management',
    url: routers['Customer Management']
  },
  {
    image: EmployeeSvg,
    label: 'Employee',
    url: routers.Employee
  },
  {
    image: NotificationSvg,
    label: 'Notifications',
    url: routers.Notifications,
    chipCount: 10
  }
]

export const SidebarIntegrationItems: SidebarItem[] = [
  {
    image: GoogleSvg,
    label: 'Google Drive',
    url: routers['Google Drive']
  },
  {
    image: PaypalSvg,
    label: 'Paypal',
    url: routers.Paypal
  }
]

export const SidebarMenuItems: SidebarItem[] = [
  {
    image: SettingSvg,
    label: 'Settings',
    url: ''
  },
  {
    image: HelpCenterSvg,
    label: 'Help Center',
    url: ''
  },
  {
    image: ReferSvg,
    label: 'Refer family & friends',
    url: ''
  }
]
