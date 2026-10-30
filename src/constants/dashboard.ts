import CupSvg from '@/assets/svg/Cup.svg'
import TagSvg from '@/assets/svg/Tag.svg'
import TickCircleSvg from '@/assets/svg/Tick Circle.svg'
import CloseCircleSvg from '@/assets/svg/Close Circle.svg'

export type StatusType = {
  percent: number
  status: string
}

const DASHBOARD_CARD = ['Average Completion', 'Total Order', 'Completed', 'Overdue'] as const

export type DashboardCardType = (typeof DASHBOARD_CARD)[number]

export interface DashboardCardItem {
  caption: string
  body: string
  icon: string
  statusInfo?: StatusType
}

export const DashboardCardItems: DashboardCardItem[] = [
  {
    caption: 'Average Completion',
    body: '6.382%',
    icon: CupSvg,
    statusInfo: { percent: 5, status: 'Healthy' }
  },
  { caption: 'Total Order', body: '524', icon: TagSvg },
  {
    caption: 'Completed',
    body: '524',
    icon: TickCircleSvg,
    statusInfo: { percent: 5, status: 'Healthy' }
  },
  {
    caption: 'Overdue',
    body: '1',
    icon: CloseCircleSvg
  }
]
