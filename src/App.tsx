import { useState } from 'react'
import AnalyticsPage from './components/AnalyticsPage'
import CallHistoryPage from './components/CallHistoryPage'
import DashboardPage from './components/DashboardPage'
import KnowledgeBasePage from './components/KnowledgeBasePage'
import LeadsPage from './components/LeadsPage'
import LoginPage from './components/LoginPage'
import PhoneNumbersPage from './components/PhoneNumbersPage'
import type { AuthenticatedView } from './components/SidebarLayout'

type View = 'login' | AuthenticatedView

const App = () => {
  const [view, setView] = useState<View>('login')

  const handleSignOut = () => setView('login')
  const handleNavigate = (next: AuthenticatedView) => setView(next)

  if (view === 'login') {
    return <LoginPage onShowDashboard={() => setView('dashboard')} />
  }

  if (view === 'dashboard') {
    return <DashboardPage onSignOut={handleSignOut} onNavigate={handleNavigate} />
  }

  if (view === 'leads') {
    return <LeadsPage onNavigate={handleNavigate} onSignOut={handleSignOut} />
  }

  if (view === 'callHistory') {
    return <CallHistoryPage onNavigate={handleNavigate} onSignOut={handleSignOut} />
  }

  if (view === 'phoneNumbers') {
    return <PhoneNumbersPage onNavigate={handleNavigate} onSignOut={handleSignOut} />
  }

  if (view === 'knowledgeBase') {
    return <KnowledgeBasePage onNavigate={handleNavigate} onSignOut={handleSignOut} />
  }

  return <AnalyticsPage onNavigate={handleNavigate} onSignOut={handleSignOut} />
}

export default App
