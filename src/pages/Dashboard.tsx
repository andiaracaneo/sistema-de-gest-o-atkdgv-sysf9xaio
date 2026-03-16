import { useAppStore } from '@/stores/useAppStore'
import { StudentDashboard } from '@/components/dashboard/StudentDashboard'
import { TeacherDashboard } from '@/components/dashboard/TeacherDashboard'
import { Navigate } from 'react-router-dom'

export default function Dashboard() {
  const { user } = useAppStore()

  if (!user) return null

  if (user.role === 'student') return <StudentDashboard />
  if (user.role === 'teacher' || user.role === 'master') return <TeacherDashboard />

  // Administrative Dashboard Redirect (OrgOverview)
  return <Navigate to="/admin" replace />
}
