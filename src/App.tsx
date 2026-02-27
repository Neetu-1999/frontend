import { useState } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom'
import AnalyticsPage from './components/AnalyticsPage'
import CallHistoryPage from './components/CallHistoryPage'
import DashboardPage from './components/DashboardPage'
import KnowledgeBasePage from './components/KnowledgeBasePage'
import LeadsPage from './components/LeadsPage'
import LoginPage from './components/LoginPage'
import SignUpPage from './components/SignUpPage'
import PhoneNumbersPage from './components/PhoneNumbersPage'

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const navigate = useNavigate();

  const handleSignOut = () => {
    setIsAuthenticated(false)
    navigate('/login')
  }
  const handleLogin = () => setIsAuthenticated(true)
  const handleNavigate = (next: string) => {
    // convert view name to route and navigate
    switch (next) {
      case 'dashboard':
        navigate('/dashboard');
        break;
      case 'leads':
        navigate('/leads');
        break;
      case 'callHistory':
        navigate('/callHistory');
        break;
      case 'phoneNumbers':
        navigate('/phoneNumbers');
        break;
      case 'knowledgeBase':
        navigate('/knowledgeBase');
        break;
      case 'analytics':
        navigate('/analytics');
        break;
      default:
        break;
    }
  }

  return (
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/signup" element={<SignUpPage />} />

        {/* authenticated views */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <DashboardPage
                onSignOut={handleSignOut}
                onNavigate={handleNavigate}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/leads"
          element={
            isAuthenticated ? (
              <LeadsPage
                onNavigate={handleNavigate}
                onSignOut={handleSignOut}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/callHistory"
          element={
            isAuthenticated ? (
              <CallHistoryPage
                onNavigate={handleNavigate}
                onSignOut={handleSignOut}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/phoneNumbers"
          element={
            isAuthenticated ? (
              <PhoneNumbersPage
                onNavigate={handleNavigate}
                onSignOut={handleSignOut}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/knowledgeBase"
          element={
            isAuthenticated ? (
              <KnowledgeBasePage
                onNavigate={handleNavigate}
                onSignOut={handleSignOut}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/analytics"
          element={
            isAuthenticated ? (
              <AnalyticsPage
                onNavigate={handleNavigate}
                onSignOut={handleSignOut}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* default route */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  )
}

export default App
