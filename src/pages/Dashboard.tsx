import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Calendar, Medal, Users } from 'lucide-react'

export default function Dashboard() {
  const { user, users, exams } = useAppStore()
  const navigate = useNavigate()

  if (!user) return null

  const myExams = exams.filter((e) => e.studentId === user?.id)
  const pendingInvites = myExams.filter((e) => e.status === 'invited')

  const getBeltClass = (belt?: string) => {
    if (!belt) return 'bg-white border-2 border-slate-200 text-slate-800'
    const b = belt.toLowerCase()
    if (b.includes('preta')) return 'bg-slate-900 text-white'
    if (b.includes('vermelha')) return 'bg-red-600 text-white'
    if (b.includes('azul')) return 'bg-blue-600 text-white'
    if (b.includes('verde')) return 'bg-green-600 text-white'
    if (b.includes('amarela')) return 'bg-yellow-400 text-yellow-900'
    return 'bg-white border-2 border-slate-200 text-slate-800'
  }

  const orderedBelts = [
    'Kids Branca',
    'Kids Amarela',
    'Kids Azul',
    'Kids Vermelha',
    'Branca',
    'Amarela',
    'Amarela Ponta Verde',
    'Verde',
    'Verde Ponta Azul',
    'Azul',
    'Azul Ponta Vermelha',
    'Vermelha',
    'Vermelha Ponta Preta',
    'Candidato a Faixa Preta',
    'Preta',
  ]

  const AffiliateBadge = () => (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-md font-mono text-sm border border-primary/20 mt-2 mb-6">
      <span className="font-semibold uppercase text-xs tracking-wider">Cód. Filiado:</span>
      {user.affiliateCode}
    </div>
  )

  if (user?.role === 'student') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Olá, {user.name}</h2>
          <AffiliateBadge />
        </div>

        {pendingInvites.length > 0 && (
          <Card className="border-l-4 border-l-primary bg-blue-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-primary">
                <AlertCircle className="h-5 w-5" /> Novo Convite de Exame!
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                Você foi convidado para o exame de faixa {pendingInvites[0].targetBelt}.
              </p>
              <Button onClick={() => navigate('/exames')}>Realizar Inscrição</Button>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Sua Graduação Atual</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-6">
              <div
                className={`w-full max-w-[200px] h-16 rounded-md shadow-sm flex items-center justify-center font-bold text-xl mb-4 ${getBeltClass(user.belt)}`}
              >
                {user.belt}
              </div>
              <p className="text-muted-foreground text-sm">Equipe: {user.team}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Trilha de Evolução</CardTitle>
              <CardDescription>Seu progresso nas graduações oficiais</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative border-l-2 border-slate-200 ml-3 mt-2 space-y-6">
                {orderedBelts.map((belt, idx) => {
                  const currentIdx = orderedBelts.indexOf(user.belt || 'Branca')
                  const isAchieved = currentIdx >= idx
                  const isCurrent = user.belt === belt

                  return (
                    <div key={belt} className="relative pl-6">
                      <div
                        className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 ${isAchieved ? 'bg-primary border-primary' : 'bg-white border-slate-300'} ${isCurrent ? 'ring-4 ring-primary/20' : ''}`}
                      />
                      <p
                        className={`font-medium ${isAchieved ? 'text-slate-900' : 'text-slate-400'}`}
                      >
                        {belt}
                      </p>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (user?.role === 'teacher') {
    const myStudents = users.filter((u) => u.role === 'student' && u.team === user.team)
    const myStudentsIds = myStudents.map((s) => s.id)
    const relevantExams = exams.filter((e) => myStudentsIds.includes(e.studentId))
    const studentsReady = relevantExams.filter((e) => e.status === 'theory_done').length

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Painel do Professor</h2>
          <AffiliateBadge />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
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
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Visão Geral da Associação</h2>
        <AffiliateBadge />
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.filter((u) => u.role === 'student').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Exames no Ano</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{exams.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Aprovação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">92%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Equipes Ativas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">
              {new Set(users.map((u) => u.team).filter(Boolean)).size}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
