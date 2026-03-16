import { useAppStore } from '@/stores/useAppStore'
import { StudentDashboard } from '@/components/dashboard/StudentDashboard'
import { TeacherDashboard } from '@/components/dashboard/TeacherDashboard'
import { OrgOverview } from '@/components/dashboard/OrgOverview'

export default function Dashboard() {
  const { user } = useAppStore()

  if (!user) return null

  if (user.role === 'student') return <StudentDashboard />
  if (user.role === 'teacher' || user.role === 'master') return <TeacherDashboard />
  return <OrgOverview />
}
