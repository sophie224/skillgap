import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { GuestOnly } from './components/auth/GuestOnly'
import { RequireAuth } from './components/auth/RequireAuth'
import { AppLayout } from './components/layout/AppLayout'
import { LoginPage } from './pages/LoginPage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { SignUpPage } from './pages/SignUpPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<GuestOnly />}>
            <Route path="login" element={<LoginPage />} />
            <Route path="signup" element={<SignUpPage />} />
          </Route>
          <Route element={<RequireAuth />}>
            <Route element={<AppLayout />}>
              <Route index element={<PlaceholderPage title="Dashboard" description="Job readiness, skill gap and today's plan." />} />
              <Route path="roadmap" element={<PlaceholderPage title="Roadmap" description="Your week-by-week learning plan." />} />
              <Route path="skills" element={<PlaceholderPage title="Skills" description="Your level vs. what jobs need." />} />
              <Route path="jobs" element={<PlaceholderPage title="Jobs" description="Jobs you saved and analyzed." />} />
              <Route path="analyze" element={<PlaceholderPage title="Analyze a job" description="Paste a job posting to see your match and gaps." />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
