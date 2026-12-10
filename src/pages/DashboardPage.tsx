import { useSearchParams } from 'react-router-dom'
import { Card } from '../components/Card'
import { PageError } from '../components/PageError'
import { DashboardEmpty } from '../components/dashboard/DashboardEmpty'
import { DashboardHeader } from '../components/dashboard/DashboardHeader'
import { DashboardSkeleton } from '../components/dashboard/DashboardSkeleton'
import { RadarLegend } from '../components/dashboard/RadarLegend'
import { MatchCard } from '../components/dashboard/MatchCard'
import { SavedJobsCard } from '../components/dashboard/SavedJobsCard'
import { SkillRadar } from '../components/dashboard/SkillRadar'
import { StreakCard } from '../components/dashboard/StreakCard'
import { WeekCard } from '../components/dashboard/WeekCard'
import { useDashboard } from '../hooks/useDashboard'
import { radarSkills } from '../lib/dashboard'
import { usePageTitle } from '../hooks/usePageTitle'

export function DashboardPage() {
  usePageTitle('Dashboard')
  const [searchParams, setSearchParams] = useSearchParams()
  const { state, reload, toggleTask, taskError, pendingIds } = useDashboard(searchParams.get('job'))

  if (state.status === 'loading') return <DashboardSkeleton />
  if (state.status === 'error') return <PageError title="Could not load your dashboard" message={state.message} onRetry={reload} />

  const { data } = state
  if (!data.target) return <DashboardEmpty firstName={data.firstName} />

  return (
    <div className={`flex flex-col gap-6 transition-opacity ${state.refreshing ? 'opacity-60' : ''}`} aria-busy={state.refreshing}>
      <DashboardHeader
        firstName={data.firstName}
        today={data.today}
        jobs={data.jobs}
        target={data.target}
        onSelectJob={(jobId) => setSearchParams({ job: jobId })}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Your skill shape vs. the job" aside={<RadarLegend />}>
          {data.target.gaps.length > 0 ? (
            <SkillRadar skills={radarSkills(data.target.gaps)} />
          ) : (
            <p className="text-sm text-muted">This job has no skills yet. Edit it to add the skills it asks for.</p>
          )}
        </Card>
        <MatchCard score={data.target.score} gaps={data.target.gaps} week={data.week} />
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <WeekCard week={data.week} hasRoadmap={data.hasRoadmap} taskError={taskError} pendingIds={pendingIds} onToggle={toggleTask} />
        <SavedJobsCard jobs={data.savedJobs} targetId={data.target.id} />
        <StreakCard streak={data.streak} activity={data.activity} today={data.today} />
      </div>
    </div>
  )
}
