import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Users, Swords, Clock, PlayCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getNextBelt } from '@/pages/Exames'

export function TeacherDashboard() {
  const { user, users, exams, startArenaEvaluation } = useAppStore()
  const navigate = useNavigate()

  if (!user) return null

  const myStudents = users
    .filter((u) => u.role === 'student' && u.mentor === user.name)
    .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())

  const studentsWithoutExams = myStudents.filter((s) => !exams.some((e) => e.studentId === s.id))
  const newRegistrationsCount = studentsWithoutExams.length

  const evaluatingExams = exams.filter(
    (e) => e.status === 'evaluating' && myStudents.some((s) => s.id === e.studentId),
  )

  const handleStartEval = (studentId: string, belt: string) => {
    const targetBelt = getNextBelt(belt) || belt
    const examId = startArenaEvaluation(studentId, belt as any, targetBelt as any, user.name)
    navigate(`/exames/arena/${examId}`)
  }

  return (
    <div className="space-y-6 pb-10 animate-fade-in-up">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-800">Painel do Professor</h2>
        <p className="text-muted-foreground mt-1">
          Gerencie seus alunos, novos cadastros e a Arena de Avaliação.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-indigo-200 bg-indigo-50/50 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-100 rounded-bl-full -z-10" />
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-indigo-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600" />
              Novos Cadastros
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-indigo-700">{newRegistrationsCount}</div>
            <p className="text-xs text-indigo-600/80 mt-1 font-medium">
              Aguardando Avaliação Inicial
            </p>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50/50 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-amber-900 flex items-center gap-2">
              <Swords className="w-4 h-4 text-amber-600" />
              Em Avaliação (Arena)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-amber-700">{evaluatingExams.length}</div>
            <p className="text-xs text-amber-600/80 mt-1 font-medium">Testes em andamento</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              Total de Alunos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-slate-800">{myStudents.length}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Gestão de Alunos (Fila de Cadastro)</CardTitle>
          <CardDescription>
            Lista cronológica de alunos que escolheram você como mentor. Inicie a avaliação na Arena
            para prosseguir.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data Cadastro</TableHead>
                <TableHead>Aluno</TableHead>
                <TableHead>Faixa Atual</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myStudents.map((student) => {
                const activeExam = exams.find(
                  (e) =>
                    e.studentId === student.id &&
                    e.status !== 'approved' &&
                    e.status !== 'rejected',
                )

                return (
                  <TableRow key={student.id}>
                    <TableCell className="text-xs text-slate-500">
                      {new Date(student.createdAt || Date.now()).toLocaleDateString('pt-BR')}
                    </TableCell>
                    <TableCell className="font-bold text-slate-800">{student.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{student.belt || 'Branca'}</Badge>
                    </TableCell>
                    <TableCell>
                      {!activeExam ? (
                        <Badge className="bg-indigo-100 text-indigo-800 border-indigo-200 hover:bg-indigo-100">
                          Novo Cadastro
                        </Badge>
                      ) : activeExam.status === 'evaluating' ? (
                        <Badge className="bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100">
                          Na Arena
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-xs">
                          {activeExam.status.replace(/_/g, ' ')}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {!activeExam ? (
                        <Button
                          size="sm"
                          className="bg-indigo-600 hover:bg-indigo-700 shadow-sm"
                          onClick={() => handleStartEval(student.id, student.belt || 'Branca')}
                        >
                          <PlayCircle className="w-4 h-4 mr-1.5" /> Iniciar Avaliação
                        </Button>
                      ) : activeExam.status === 'evaluating' ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-400 text-amber-700 bg-amber-50"
                          onClick={() => navigate(`/exames/arena/${activeExam.id}`)}
                        >
                          Continuar Avaliação
                        </Button>
                      ) : (
                        <Button size="sm" variant="ghost" disabled>
                          Aguardando Próxima Fase
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
              {myStudents.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                    Nenhum aluno associado a você.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
