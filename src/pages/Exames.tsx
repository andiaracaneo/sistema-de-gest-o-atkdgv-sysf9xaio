import { useAppStore } from '@/stores/useAppStore'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card'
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
import { useNavigate } from 'react-router-dom'
import { CheckCircle, PlayCircle } from 'lucide-react'

export default function Exames() {
  const { user, users, exams } = useAppStore()
  const navigate = useNavigate()

  if (!user) return null

  const getStatusBadge = (status: string) => {
    const map: Record<
      string,
      { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }
    > = {
      invited: { label: 'Convite Recebido', variant: 'default' },
      pending_payment: { label: 'Aguardando Pagamento', variant: 'secondary' },
      registered: { label: 'Inscrito', variant: 'outline' },
      theory_done: { label: 'Teoria Concluída', variant: 'outline' },
      evaluated: { label: 'Avaliado', variant: 'secondary' },
      approved: { label: 'Aprovado', variant: 'default' },
      rejected: { label: 'Reprovado', variant: 'destructive' },
    }
    const mapped = map[status] || { label: status, variant: 'outline' }
    return <Badge variant={mapped.variant}>{mapped.label}</Badge>
  }

  if (user.role === 'student') {
    const myExams = exams.filter((e) => e.studentId === user.id)

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold tracking-tight">Meus Exames</h2>
        </div>

        {myExams.length === 0 ? (
          <Card className="bg-slate-50 border-dashed">
            <CardContent className="py-10 text-center text-muted-foreground">
              Nenhum exame em andamento.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {myExams.map((exam) => (
              <Card key={exam.id} className="overflow-hidden transition-all hover:shadow-md">
                <div className="h-2 w-full bg-primary" />
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>Exame para Faixa {exam.targetBelt}</CardTitle>
                    {getStatusBadge(exam.status)}
                  </div>
                  <CardDescription>
                    Data prevista: {new Date(exam.date).toLocaleDateString('pt-BR')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Faixa Atual:</span>
                    <span className="font-medium">{exam.currentBelt}</span>
                  </div>
                  {exam.theoreticalScore !== undefined && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Nota Teórica:</span>
                      <span className="font-medium">{exam.theoreticalScore} / 100</span>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="bg-slate-50 border-t flex justify-end">
                  {exam.status === 'invited' && (
                    <Button onClick={() => navigate(`/exames/inscricao/${exam.id}`)}>
                      Realizar Inscrição
                    </Button>
                  )}
                  {exam.status === 'registered' && (
                    <Button
                      onClick={() => navigate(`/exames/teorico/${exam.id}`)}
                      className="gap-2"
                    >
                      <PlayCircle className="w-4 h-4" /> Iniciar Prova Teórica
                    </Button>
                  )}
                  {exam.status === 'approved' && (
                    <Button
                      variant="outline"
                      className="text-green-600 border-green-200 hover:bg-green-50"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" /> Baixar Certificado
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    )
  }

  // Teacher or Admin View: Scoped data
  const relevantExams =
    user.role === 'admin'
      ? exams
      : exams.filter((e) => {
          const student = users.find((u) => u.id === e.studentId)
          return student?.team === user.team
        })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Gestão de Exames</h2>
        <Button>+ Novo Convite</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Alunos em Processo de Exame</CardTitle>
          {user.role === 'teacher' && (
            <CardDescription>Mostrando alunos da equipe: {user.team}</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Aluno</TableHead>
                <TableHead>Faixa Pretendida</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {relevantExams.map((exam) => (
                <TableRow key={exam.id}>
                  <TableCell className="font-medium">{exam.studentName}</TableCell>
                  <TableCell>{exam.targetBelt}</TableCell>
                  <TableCell>{getStatusBadge(exam.status)}</TableCell>
                  <TableCell className="text-right">
                    {exam.status === 'theory_done' && (
                      <Button size="sm" onClick={() => navigate(`/exames/avaliar/${exam.id}`)}>
                        Avaliar Prática
                      </Button>
                    )}
                    {exam.status === 'approved' && (
                      <Button size="sm" variant="outline" disabled>
                        Finalizado
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              {relevantExams.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-6 text-muted-foreground">
                    Nenhum aluno em processo de exame na sua equipe.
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
