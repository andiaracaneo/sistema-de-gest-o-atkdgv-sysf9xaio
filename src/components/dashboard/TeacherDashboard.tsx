import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, HeartPulse, Medal, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { AffiliateBadge, getCertificateStatus } from './DashboardUtils'
import { StudentList } from '../StudentList'
import { SpecialAttentionPanel } from './SpecialAttentionPanel'

export function TeacherDashboard() {
  const { user, users, exams } = useAppStore()
  const navigate = useNavigate()

  if (!user) return null

  const myStudents = users.filter((u) => u.role === 'student' && u.team === user.team)
  const myStudentsIds = myStudents.map((s) => s.id)
  const relevantExams = exams.filter((e) => myStudentsIds.includes(e.studentId))
  const studentsReady = relevantExams.filter((e) => e.status === 'theory_done').length

  const expiringCerts = myStudents.filter((s) => {
    const st = getCertificateStatus(s.medicalCertificateExpirationDate).status
    return st === 'expired' || st === 'expiring'
  })

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Painel do Professor</h2>
        <AffiliateBadge code={user.affiliateCode} />
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Meus Alunos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{myStudents.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Exames em Andamento</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {
                relevantExams.filter((e) => e.status !== 'approved' && e.status !== 'rejected')
                  .length
              }
            </div>
          </CardContent>
        </Card>

        <Card className={studentsReady > 0 ? 'border-primary' : ''}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Para Avaliar</CardTitle>
            <Medal className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{studentsReady}</div>
            {studentsReady > 0 && (
              <Button
                variant="link"
                className="p-0 h-auto text-xs mt-1"
                onClick={() => navigate('/exames')}
              >
                Avaliar agora
              </Button>
            )}
          </CardContent>
        </Card>

        <Card className={expiringCerts.length > 0 ? 'border-amber-500 bg-amber-50/50' : ''}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Atestados Pendentes</CardTitle>
            <HeartPulse
              className={`h-4 w-4 ${expiringCerts.length > 0 ? 'text-amber-600' : 'text-muted-foreground'}`}
            />
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${expiringCerts.length > 0 ? 'text-amber-600' : ''}`}
            >
              {expiringCerts.length}
            </div>
          </CardContent>
        </Card>
      </div>

      <SpecialAttentionPanel scopedExams={relevantExams} />

      <StudentList students={myStudents} title="Meus Alunos (Saúde e Documentos)" />
    </div>
  )
}
