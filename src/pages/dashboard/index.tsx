import { DashboardContainer } from './dashboard.style'
import DashboardHeader from './DashboardHeader'
import DashboardCards from './DashboardCards'
import DashboardCharts from './DashboardCharts'

export default function Dashboard() {
  return (
    <DashboardContainer disableGutters>
      <DashboardHeader />
      <DashboardCards />
      {/* <DashboardCharts /> */}
    </DashboardContainer>
  )
}
