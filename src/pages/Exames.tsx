import { useState } from 'react'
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useNavigate } from 'react-router-dom'
import { Award, PlayCircle, Plus, ClipboardEdit } from 'lucide-react'
import { Belt, ExamRecord } from '@/types'
import { toast } from '@/hooks/use-toast'

export const BELT_SEQUENCE: Belt[] = [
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

export default function Exames() {
  const { user, users, exams, inviteExam, authorizeForExam, requestExam } = useAppStore()
  const navigate = useNavigate()

  const [inviteOpen, setInviteOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState('')
  const [selectedBelt, setSelectedBelt] = useState('')

  const [requestOpen, setRequestOpen] = useState(false)
  const [targetBelt, setTargetBelt] = useState('')

  if (!user) return null

  const handleInvite = () => {
    if (!selectedStudent || !selectedBelt) return
    inviteExam(selectedStudent, selectedBelt as Belt)
    setInviteOpen(false)
    setSelectedStudent('')
    setSelectedBelt('')
    toast({
      title: 'Convite enviado!',
      description: 'O aluno foi notificado com sucesso no sistema.',
    })
  }

  const handleRequestExam = () => {
    if (!targetBelt) return
    requestExam(user.id, user.belt || 'Branca', targetBelt as Belt)
    setRequestOpen(false)
  }

  const generateCertificate = (exam: ExamRecord) => {
    const html = `
      <html>
        <head>
          <title>Certificado de Graduação - ${exam.studentName}</title>
          <style>
            @page { size: landscape; margin: 0; }
            body { 
              font-family: 'Georgia', serif; margin: 0; padding: 40px; 
              background: #fff; color: #1e293b; display: flex; 
              align-items: center; justify-content: center; 
              height: 100vh; box-sizing: border-box; 
            }
            .cert-container { 
              border: 12px double #d4af37; padding: 60px 40px; 
              text-align: center; width: 100%; max-width: 900px; 
              background: #fafaf9; position: relative; 
              box-shadow: 0 10px 30px rgba(0,0,0,0.1); 
            }
            h1 { font-size: 48px; color: #d4af37; margin: 0 0 20px 0; text-transform: uppercase; letter-spacing: 2px; }
            .subtitle { font-size: 24px; color: #475569; margin-bottom: 40px; font-style: italic; }
            .name { 
              font-size: 42px; font-weight: bold; color: #0f172a; 
              margin: 20px 0; border-bottom: 2px solid #cbd5e1; 
              display: inline-block; padding: 0 40px 10px; 
            }
            .body-text { font-size: 22px; color: #334155; margin: 30px 0; line-height: 1.5; }
            .belt { font-size: 36px; font-weight: bold; color: #b91c1c; margin: 10px 0; text-transform: uppercase; }
            .footer { margin-top: 80px; display: flex; justify-content: space-around; align-items: flex-end; }
            .signature { border-top: 2px solid #0f172a; padding-top: 10px; width: 300px; }
            .signature p { margin: 5px 0; font-size: 16px; color: #475569; }
            .date { font-size: 18px; color: #64748b; margin-top: 40px; }
          </style>
        </head>
        <body>
          <div class="cert-container">
            <h1>Certificado de Graduação</h1>
            <div class="subtitle">Associação de Taekwondo da Grande Vitória</div>
            <div class="body-text">Certificamos com honra e mérito que</div>
            <div class="name">${exam.studentName}</div>
            <div class="body-text">
              concluiu com êxito os requisitos teóricos e práticos, sendo aprovado(a) para a graduação de
              <div class="belt">Faixa ${exam.targetBelt}</div>
            </div>
            <div class="date">Vitória - ES, ${new Date(exam.date).toLocaleDateString('pt-BR')}</div>
            <div class="footer">
              <div class="signature">
                <p><strong>Mestra Manuela Feliz</strong></p>
                <p>Avaliadora Oficial - Faixa Preta</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `
    const printWin = window.open('', '_blank')
    if (printWin) {
      printWin.document.write(html)
      printWin.document.close()
      printWin.focus()
      setTimeout(() => {
        printWin.print()
      }, 250)
    }
  }

  const getStatusBadge = (status: string) => {
    const map: Record<
      string,
      { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }
    > = {
      invited: { label: 'Convite Recebido', variant: 'default' },
      pending_technical_approval: { label: 'Aguardando Avaliação Técnica', variant: 'secondary' },
      authorized_for_payment: { label: 'Aprovado (Aguardando Pagto)', variant: 'outline' },
      payment_under_review: { label: 'Em Análise Financeira', variant: 'secondary' },
      theory_unlocked: { label: 'Teoria Liberada', variant: 'default' },
      theory_done: { label: 'Teoria Concluída', variant: 'outline' },
      authorized_by_professor: { label: 'Autorizado (Mestra)', variant: 'secondary' },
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
          <Dialog open={requestOpen} onOpenChange={setRequestOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
                <ClipboardEdit className="w-4 h-4" /> Solicitar Exame
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Solicitação de Exame</DialogTitle>
                <DialogDescription>
                  Informe a graduação pretendida. O seu professor receberá a solicitação e fará a
                  avaliação técnica para autorizar sua participação.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label>Sua Faixa Atual</Label>
                  <Input value={user.belt || 'Branca'} disabled className="bg-slate-50 font-bold" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetBelt">Faixa Pretendida</Label>
                  <Select value={targetBelt} onValueChange={setTargetBelt}>
                    <SelectTrigger id="targetBelt">
                      <SelectValue placeholder="Selecione a próxima graduação" />
                    </SelectTrigger>
                    <SelectContent>
                      {BELT_SEQUENCE.map((belt) => (
                        <SelectItem key={belt} value={belt}>
                          {belt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setRequestOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleRequestExam} disabled={!targetBelt}>
                  Enviar Solicitação
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {myExams.length === 0 ? (
          <Card className="bg-slate-50 border-dashed">
            <CardContent className="py-10 text-center text-muted-foreground flex flex-col items-center gap-2">
              <p>Nenhum exame em andamento.</p>
              <Button variant="outline" onClick={() => setRequestOpen(true)}>
                Iniciar Solicitação de Exame
              </Button>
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
                <CardFooter className="bg-slate-50 border-t flex justify-end gap-2">
                  {exam.status === 'invited' && (
                    <Button onClick={() => navigate(`/exames/inscricao/${exam.id}`)}>
                      Aceitar e Inscrever
                    </Button>
                  )}
                  {exam.status === 'pending_technical_approval' && (
                    <Button disabled variant="secondary" className="opacity-80">
                      Aguardando Avaliação Técnica
                    </Button>
                  )}
                  {exam.status === 'authorized_for_payment' && (
                    <Button
                      onClick={() => navigate(`/exames/inscricao/${exam.id}`)}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Realizar Pagamento
                    </Button>
                  )}
                  {exam.status === 'payment_under_review' && (
                    <Button disabled variant="secondary" className="opacity-80">
                      Em Análise Financeira
                    </Button>
                  )}
                  {exam.status === 'theory_unlocked' && (
                    <Button
                      onClick={() => navigate(`/exames/teorico/${exam.id}`)}
                      className="gap-2 bg-green-600 hover:bg-green-700 text-white"
                    >
                      <PlayCircle className="w-4 h-4" /> Iniciar Prova Teórica
                    </Button>
                  )}
                  {exam.status === 'approved' && (
                    <Button
                      variant="outline"
                      className="text-green-600 border-green-200 hover:bg-green-50 shadow-sm"
                      onClick={() => generateCertificate(exam)}
                    >
                      <Award className="w-4 h-4 mr-2" /> Baixar Certificado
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

  // Teacher, Admin or Master View
  const relevantExams =
    user.role === 'admin' || user.role === 'master'
      ? exams
      : exams.filter((e) => {
          const student = users.find((u) => u.id === e.studentId)
          return student?.team === user.team
        })

  const availableStudents =
    user.role === 'admin' || user.role === 'master'
      ? users.filter((u) => u.role === 'student')
      : users.filter((u) => u.role === 'student' && u.team === user.team)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Gestão de Exames</h2>
        <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> Novo Convite
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Convidar para Exame</DialogTitle>
              <DialogDescription>
                Selecione o aluno registrado e a próxima graduação seguindo a sequência oficial.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="student">Aluno Registrado</Label>
                <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                  <SelectTrigger id="student">
                    <SelectValue placeholder="Selecione o aluno" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableStudents.length === 0 ? (
                      <div className="p-4 text-sm text-center text-slate-500">
                        Nenhum aluno encontrado em sua equipe.
                      </div>
                    ) : (
                      availableStudents.map((student) => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.name} ({student.belt || 'Branca'})
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="belt">Faixa Pretendida</Label>
                <Select
                  value={selectedBelt}
                  onValueChange={setSelectedBelt}
                  disabled={!selectedStudent}
                >
                  <SelectTrigger id="belt">
                    <SelectValue placeholder="Selecione a graduação alvo" />
                  </SelectTrigger>
                  <SelectContent>
                    {BELT_SEQUENCE.map((belt) => (
                      <SelectItem key={belt} value={belt}>
                        {belt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setInviteOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleInvite} disabled={!selectedStudent || !selectedBelt}>
                Enviar Convite
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
                    {exam.status === 'pending_technical_approval' && user.role === 'teacher' && (
                      <Button
                        size="sm"
                        onClick={() => authorizeForExam(exam.id)}
                        className="bg-indigo-600 hover:bg-indigo-700"
                      >
                        Aprovar (Técnico)
                      </Button>
                    )}
                    {exam.status === 'approved' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-green-200 text-green-700 bg-green-50 hover:bg-green-100 hover:text-green-800"
                        onClick={() => generateCertificate(exam)}
                      >
                        <Award className="w-4 h-4 mr-1.5" /> Certificado PDF
                      </Button>
                    )}
                    {exam.status === 'rejected' && (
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
