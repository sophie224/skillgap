import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { PlaceholderPage } from './pages/PlaceholderPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<PlaceholderPage title="Dashboard" description="Job readiness, skill gap and today's plan." />} />
          <Route path="roadmap" element={<PlaceholderPage title="Roadmap" description="Your week-by-week learning plan." />} />
          <Route path="skills" element={<PlaceholderPage title="Skills" description="Your level vs. what jobs need." />} />
          <Route path="jobs" element={<PlaceholderPage title="Saved jobs" description="Jobs you analyzed." />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
