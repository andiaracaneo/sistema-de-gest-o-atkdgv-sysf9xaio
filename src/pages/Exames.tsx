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
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { useNavigate } from 'react-router-dom'
import {
  Award,
  ClipboardEdit,
  Info,
  UploadCloud,
  MapPin,
  Calendar,
  CreditCard,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Plus,
  PlayCircle,
} from 'lucide-react'
import { Belt, ExamRecord, ExamStatus } from '@/types'
import { toast } from '@/hooks/use-toast'

export const BELT_SEQUENCE: Belt[] = [
  'Kids Branca',
  'Kids Amarela',
  'Kids Verde',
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

export const getNextBelt = (current: string): Belt | null => {
  const map: Record<string, Belt> = {
    'Kids Branca': 'Kids Amarela',
    'Kids Amarela': 'Kids Verde',
    'Kids Verde': 'Kids Azul',
    'Kids Azul': 'Kids Vermelha',
    'Kids Vermelha': 'Amarela',
    Branca: 'Amarela',
    Amarela: 'Amarela Ponta Verde',
    'Amarela Ponta Verde': 'Verde',
    Verde: 'Verde Ponta Azul',
    'Verde Ponta Azul': 'Azul',
    Azul: 'Azul Ponta Vermelha',
    'Azul Ponta Vermelha': 'Vermelha',
    Vermelha: 'Vermelha Ponta Preta',
    'Vermelha Ponta Preta': 'Candidato a Faixa Preta',
    'Candidato a Faixa Preta': 'Preta',
  }
  return map[current] || null
}

const STEPS = [
  { label: 'Cadastro Realizado', idx: 0 },
  { label: 'Em Avaliação', idx: 1 },
  { label: 'Pagamento Pendente', idx: 2 },
  { label: 'Pgto em Análise', idx: 3 },
  { label: 'Exame Liberado', idx: 4 },
]

const getStep = (status: ExamStatus) => {
  if (status === 'pending_technical_approval') return 0
  if (status === 'evaluating') return 1
  if (status === 'authorized_for_payment') return 2
  if (status === 'payment_under_review') return 3
  if (
    [
      'theory_unlocked',
      'theory_done',
      'authorized_by_professor',
      'evaluated',
      'approved',
      'rejected',
    ].includes(status)
  )
    return 4
  return 0
}

export default function Exames() {
  const { user, users, exams, inviteExam, requestExam, registerPayment, startArenaEvaluation } =
    useAppStore()
  const navigate = useNavigate()

  const [inviteOpen, setInviteOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState('')

  const [requestOpen, setRequestOpen] = useState(false)

  const [receiptFile, setReceiptFile] = useState<File | null>(null)
  const [showInfo, setShowInfo] = useState(false)

  if (!user) return null

  const handleInvite = () => {
    if (!selectedStudent) return
    const student = users.find((u) => u.id === selectedStudent)
    if (!student) return
    const nextBelt = getNextBelt(student.belt || 'Branca')

    if (!nextBelt) {
      toast({
        title: 'Atenção',
        description: 'O aluno não possui próxima graduação disponível no sistema.',
        variant: 'destructive',
      })
      return
    }

    inviteExam(selectedStudent, nextBelt)
    setInviteOpen(false)
    setSelectedStudent('')
    toast({
      title: 'Convite enviado!',
      description: 'O aluno foi notificado com sucesso no sistema.',
    })
  }

  const handleRequestExam = () => {
    const age = user.birthDate
      ? new Date().getFullYear() - new Date(user.birthDate).getFullYear()
      : 99
    if (age < 3) {
      toast({
        title: 'Idade insuficiente',
        description: 'O aluno deve ter pelo menos 3 anos para participar do exame.',
        variant: 'destructive',
      })
      return
    }
    const nextBelt = getNextBelt(user.belt || 'Branca')
    if (!nextBelt) return
    requestExam(user.id, user.belt || 'Branca', nextBelt)
    setRequestOpen(false)
  }

  const handleUploadPayment = (examId: string) => {
    if (!receiptFile) return
    registerPayment(examId)
    setReceiptFile(null)
    toast({
      title: 'Comprovante enviado!',
      description: 'O administrador receberá um alerta para validação.',
    })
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
      pending_technical_approval: { label: 'Aguardando Início', variant: 'secondary' },
      evaluating: { label: 'Em Avaliação (Arena)', variant: 'secondary' },
      authorized_for_payment: { label: 'Aprovado (Aguardando Pagto)', variant: 'outline' },
      payment_under_review: { label: 'Aguardando Confirmação de Pagamento', variant: 'secondary' },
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
    const activeExam = myExams.find((e) => !['approved', 'rejected'].includes(e.status))
    const historyExams = myExams.filter((e) => ['approved', 'rejected'].includes(e.status))

    const age = user.birthDate
      ? new Date().getFullYear() - new Date(user.birthDate).getFullYear()
      : 99
    const canRequest = age >= 3
    const nextBelt = getNextBelt(user.belt || 'Branca')

    return (
      <div className="space-y-6 max-w-4xl mx-auto pb-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold tracking-tight">Módulo Exame de Faixa</h2>
          {!activeExam && (
            <Dialog open={requestOpen} onOpenChange={setRequestOpen}>
              <DialogTrigger asChild>
                <Button
                  className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
                  disabled={!canRequest || !nextBelt}
                  title={!canRequest ? 'Apenas para alunos acima de 3 anos' : ''}
                >
                  <ClipboardEdit className="w-4 h-4" /> Solicitar Exame
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Solicitação de Exame</DialogTitle>
                  <DialogDescription>
                    Verifique sua faixa atual e a próxima graduação. O sistema define a evolução com
                    base nas regras da ATKDGV.
                  </DialogDescription>
                </DialogHeader>
                {nextBelt ? (
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label>Sua Faixa Atual</Label>
                      <Input
                        value={user.belt || 'Branca'}
                        disabled
                        className="bg-slate-50 font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Próxima Graduação (Alvo)</Label>
                      <Input
                        value={nextBelt}
                        disabled
                        className="bg-green-50 font-bold text-green-800"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="py-6 text-center text-slate-500">
                    Você atingiu a graduação máxima registrada ou não há uma próxima faixa definida
                    em seu caminho atual.
                  </div>
                )}
                <DialogFooter>
                  <Button variant="outline" onClick={() => setRequestOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleRequestExam} disabled={!nextBelt}>
                    Enviar Solicitação
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {!canRequest && (
          <Alert className="bg-slate-100 border-slate-200">
            <Info className="w-5 h-5 text-slate-500" />
            <AlertTitle>Acesso Restrito</AlertTitle>
            <AlertDescription>
              O processo de exame de faixa está disponível apenas para alunos a partir de 3 anos de
              idade.
            </AlertDescription>
          </Alert>
        )}

        {activeExam ? (
          <div className="space-y-6">
            <Card className="border-indigo-100 shadow-md overflow-hidden">
              <div className="bg-indigo-50/50 p-6 border-b border-indigo-100">
                <h3 className="text-xl font-bold text-indigo-900 mb-6">
                  Acompanhamento do Exame para Faixa {activeExam.targetBelt}
                </h3>

                {/* Timeline */}
                <div className="relative flex justify-between items-center mb-4 max-w-2xl mx-auto">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-indigo-200 -z-10 rounded-full" />
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-600 -z-10 rounded-full transition-all duration-500"
                    style={{ width: `${(getStep(activeExam.status) / 4) * 100}%` }}
                  />

                  {STEPS.map((step, idx) => {
                    const currentStep = getStep(activeExam.status)
                    const isTheoryDone = activeExam.status === 'theory_done'
                    const isCompleted =
                      currentStep > idx || (currentStep === 4 && idx === 4 && isTheoryDone)
                    const isCurrent = currentStep === idx && !isCompleted

                    return (
                      <div key={idx} className="flex flex-col items-center relative">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center border-4 transition-colors duration-300 relative z-10 ${isCompleted ? 'bg-indigo-600 border-indigo-100' : isCurrent ? 'bg-white border-indigo-600' : 'bg-white border-indigo-200'}`}
                        >
                          {isCompleted && <CheckCircle2 className="w-5 h-5 text-white" />}
                        </div>
                        <span
                          className={`text-[10px] sm:text-xs font-bold mt-2 text-center absolute top-full pt-1 w-20 -ml-6 ${isCurrent ? 'text-indigo-700' : isCompleted ? 'text-slate-600' : 'text-slate-400'}`}
                        >
                          {step.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="p-6 sm:p-8 mt-6">
                {/* State 0: Pending Evaluation Start */}
                {getStep(activeExam.status) === 0 && (
                  <Alert
                    variant="default"
                    className="bg-slate-50 border-slate-200 text-slate-800 shadow-sm"
                  >
                    <Clock className="w-5 h-5 text-slate-600" />
                    <AlertTitle className="text-lg font-bold">Aguardando Avaliação</AlertTitle>
                    <AlertDescription className="mt-3 text-base">
                      <p>
                        Seu pedido de exame foi recebido! O próximo passo é a avaliação técnica do
                        seu professor na Arena de Avaliação.
                      </p>
                      <p className="mt-4 text-sm opacity-80">
                        Você será notificado assim que a avaliação começar.
                      </p>
                    </AlertDescription>
                  </Alert>
                )}

                {/* State 1: Evaluating */}
                {getStep(activeExam.status) === 1 && (
                  <Alert
                    variant="default"
                    className="bg-indigo-50 border-indigo-200 text-indigo-800 shadow-sm"
                  >
                    <PlayCircle className="w-5 h-5 text-indigo-600" />
                    <AlertTitle className="text-lg font-bold">Avaliação em Andamento</AlertTitle>
                    <AlertDescription className="mt-3 text-base">
                      <p>
                        Seu mestre está avaliando seu desempenho agora mesmo. Acompanhe a barra de
                        progresso no seu painel.
                      </p>
                    </AlertDescription>
                  </Alert>
                )}

                {/* State 2: Payment Phase */}
                {getStep(activeExam.status) === 2 && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                    <div className="flex gap-4 p-4 rounded-lg border bg-green-50 border-green-200">
                      <ShieldCheck className="w-8 h-8 text-green-600 shrink-0" />
                      <div>
                        <h4 className="font-bold text-green-800 text-lg">
                          Aprovado pelo Professor!
                        </h4>
                        <p className="text-green-700">
                          Sua avaliação técnica foi validada na Arena. Agora, realize o pagamento
                          para liberar o acesso ao material de estudo.
                        </p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4 bg-slate-50 p-5 rounded-xl border border-slate-200">
                        <h4 className="font-bold text-slate-800 flex items-center gap-2">
                          <CreditCard className="w-5 h-5 text-indigo-600" /> Instruções de Pagamento
                          (Pix)
                        </h4>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 text-center space-y-2">
                          <span className="text-sm text-slate-500 uppercase tracking-widest font-semibold">
                            Valor da Inscrição
                          </span>
                          <span className="text-4xl font-bold text-primary block">R$ 150,00</span>
                        </div>
                        <p className="text-sm text-amber-700 bg-amber-50 p-2 rounded border border-amber-200 font-medium text-center">
                          🤑 <strong>FILIADOS DA ATKDGV</strong> possuem desconto de 5% no valor da
                          taxa. Valor final: R$ 142,50
                        </p>
                        <div className="space-y-2 pt-2">
                          <Label className="text-xs text-slate-500 uppercase">
                            Chave Pix (CNPJ)
                          </Label>
                          <div className="flex gap-2">
                            <Input readOnly value="31752041000168" className="font-mono bg-white" />
                            <Button
                              variant="outline"
                              onClick={() => {
                                navigator.clipboard.writeText('31752041000168')
                                toast({ title: 'Pix copiado' })
                              }}
                            >
                              Copiar
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground text-center">
                            Associação de Taekwondo da Grande Vitória
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4 bg-indigo-50/30 p-5 rounded-xl border border-indigo-100 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-indigo-900 flex items-center gap-2">
                            <UploadCloud className="w-5 h-5 text-indigo-600" /> Envio do Comprovante
                          </h4>
                          <p className="text-sm text-indigo-700 mt-1">
                            Anexe o arquivo PDF ou a imagem do seu comprovante de transferência.
                          </p>
                        </div>
                        <div className="border-2 border-dashed border-indigo-200 bg-white rounded-xl p-6 flex flex-col items-center justify-center text-indigo-500 mt-4 relative">
                          <Input
                            type="file"
                            accept=".pdf,image/*"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
                          />
                          <UploadCloud className="h-8 w-8 mb-2 text-indigo-400" />
                          <span className="font-semibold text-indigo-700 text-sm text-center px-4">
                            {receiptFile ? receiptFile.name : 'Clique ou arraste o arquivo aqui'}
                          </span>
                        </div>
                        <Button
                          className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 shadow-sm"
                          disabled={!receiptFile}
                          onClick={() => handleUploadPayment(activeExam.id)}
                        >
                          Anexar comprovante e Enviar
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* State 3: Payment Under Review */}
                {getStep(activeExam.status) === 3 && (
                  <Alert className="bg-amber-50 border-amber-200 py-6 text-center flex flex-col items-center animate-in zoom-in-95">
                    <Clock className="w-10 h-10 text-amber-500 mb-3" />
                    <AlertTitle className="text-xl font-bold text-amber-800">
                      Aguardando Confirmação de Pagamento
                    </AlertTitle>
                    <AlertDescription className="mt-2 text-amber-700 max-w-md">
                      Recebemos seu comprovante de pagamento. Nosso setor administrativo fará a
                      validação em breve. Assim que aprovado, a prova teórica e os materiais serão
                      liberados.
                    </AlertDescription>
                  </Alert>
                )}

                {/* State 4: Exam Released */}
                {getStep(activeExam.status) >= 4 && (
                  <div className="space-y-6 animate-in fade-in">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-xl border bg-green-50 border-green-200 shadow-sm">
                      <div className="flex items-center gap-4">
                        <CheckCircle2 className="w-10 h-10 text-green-600 shrink-0" />
                        <div>
                          <h4 className="font-bold text-green-800 text-xl">
                            {activeExam.status === 'theory_done'
                              ? 'Prova Enviada com Sucesso!'
                              : 'Exame Oficialmente Liberado!'}
                          </h4>
                          <p className="text-green-700 font-medium">
                            {activeExam.status === 'theory_done'
                              ? 'Aguardando Exame Prático Presencial com a Mestra.'
                              : 'Sua inscrição foi confirmada com sucesso.'}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <Button
                          variant="outline"
                          className="flex-1 bg-white"
                          onClick={() => setShowInfo(true)}
                        >
                          Ver informações
                        </Button>
                        {activeExam.status === 'theory_unlocked' && (
                          <Button
                            onClick={() => navigate(`/exames/teorico/${activeExam.id}`)}
                            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md"
                          >
                            Acessar Prova Teórica
                          </Button>
                        )}
                      </div>
                    </div>

                    <Dialog open={showInfo} onOpenChange={setShowInfo}>
                      <DialogContent className="sm:max-w-[550px]">
                        <DialogHeader>
                          <DialogTitle className="text-xl">
                            Central de Informações do Exame
                          </DialogTitle>
                          <DialogDescription>
                            Detalhes oficiais para o 2º Exame de Graduação ATKDGV.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 pt-4">
                          <ul className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-200">
                            <li className="flex items-start gap-3">
                              <MapPin className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                              <span>
                                <strong>LOCAL:</strong> Centro Manuela Feliz (Rua Coutinho
                                Mascarenhas, 19, Centro, Vitória)
                              </span>
                            </li>
                            <li className="flex items-start gap-3">
                              <Calendar className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                              <span>
                                <strong>DATA:</strong> 29 de junho de 2025
                              </span>
                            </li>
                            <li className="flex items-start gap-3">
                              <Clock className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                              <span>
                                <strong>HORÁRIO:</strong> 09:00 hrs
                              </span>
                            </li>
                          </ul>
                          <div className="space-y-2">
                            <h5 className="font-bold text-slate-800">Materiais Obrigatórios</h5>
                            <p className="text-sm text-slate-600">
                              Dobok oficial completo, faixa atual, e garrafa de água. Chegue com 30
                              minutos de antecedência.
                            </p>
                          </div>
                          <div className="space-y-2">
                            <h5 className="font-bold text-slate-800">Regras Gerais</h5>
                            <p className="text-sm text-slate-600">
                              O silêncio no dojô é obrigatório durante a avaliação dos colegas.
                              Celulares devem estar no modo avião.
                            </p>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                )}
              </div>
            </Card>
          </div>
        ) : (
          <Card className="bg-slate-50 border-dashed">
            <CardContent className="py-12 text-center text-muted-foreground flex flex-col items-center gap-3">
              <Award className="w-12 h-12 text-slate-300" />
              <p className="text-lg font-medium text-slate-600">Nenhum exame em andamento.</p>
              <Button
                variant="outline"
                onClick={() => setRequestOpen(true)}
                disabled={!canRequest || !nextBelt}
              >
                Iniciar Solicitação de Exame
              </Button>
            </CardContent>
          </Card>
        )}

        {historyExams.length > 0 && (
          <div className="mt-10">
            <h3 className="text-lg font-bold mb-4">Histórico de Exames</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {historyExams.map((exam) => (
                <Card key={exam.id} className="opacity-80 hover:opacity-100 transition-opacity">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-base">Faixa {exam.targetBelt}</CardTitle>
                      {getStatusBadge(exam.status)}
                    </div>
                    <CardDescription>
                      {new Date(exam.date).toLocaleDateString('pt-BR')}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="pt-2 flex justify-end">
                    {exam.status === 'approved' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-green-700 border-green-200 hover:bg-green-50"
                        onClick={() => generateCertificate(exam)}
                      >
                        <Award className="w-4 h-4 mr-1.5" /> Certificado
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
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
          return student?.mentor === user.name
        })

  const availableStudents =
    user.role === 'admin' || user.role === 'master'
      ? users.filter((u) => u.role === 'student')
      : users.filter((u) => u.role === 'student' && u.mentor === user.name)

  const studentTargetObj = users.find((u) => u.id === selectedStudent)
  const targetBeltForInvite = studentTargetObj ? getNextBelt(studentTargetObj.belt || 'Branca') : ''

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
                Selecione o aluno registrado. A próxima graduação será definida automaticamente com
                base nas regras da ATKDGV.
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
                <Input
                  value={targetBeltForInvite || 'Selecione um aluno apto'}
                  disabled
                  className={targetBeltForInvite ? 'bg-green-50 font-bold' : 'bg-slate-50'}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setInviteOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleInvite} disabled={!selectedStudent || !targetBeltForInvite}>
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
            <CardDescription>Mostrando alunos da sua responsabilidade.</CardDescription>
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
                        onClick={() => {
                          const e = startArenaEvaluation(
                            exam.studentId,
                            exam.currentBelt,
                            exam.targetBelt,
                            user.name,
                          )
                          navigate(`/exames/arena/${e}`)
                        }}
                        className="bg-indigo-600 hover:bg-indigo-700"
                      >
                        <PlayCircle className="w-4 h-4 mr-1.5" /> Iniciar na Arena
                      </Button>
                    )}
                    {exam.status === 'evaluating' && user.role === 'teacher' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(`/exames/arena/${exam.id}`)}
                        className="border-amber-400 text-amber-700 hover:bg-amber-50"
                      >
                        Continuar Avaliação
                      </Button>
                    )}
                    {exam.status === 'theory_done' && ['master'].includes(user.role) && (
                      <Button
                        size="sm"
                        onClick={() => navigate(`/master-evaluation`)}
                        className="bg-indigo-600 hover:bg-indigo-700 ml-2 shadow-sm"
                      >
                        <Award className="w-4 h-4 mr-1.5" /> Painel da Mestra
                      </Button>
                    )}
                    {exam.status === 'approved' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-green-200 text-green-700 bg-green-50 hover:bg-green-100 hover:text-green-800 ml-2"
                        onClick={() => generateCertificate(exam)}
                      >
                        <Award className="w-4 h-4 mr-1.5" /> Certificado PDF
                      </Button>
                    )}
                    {exam.status === 'rejected' && (
                      <Button size="sm" variant="outline" disabled className="ml-2">
                        Finalizado
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              {relevantExams.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-6 text-muted-foreground">
                    Nenhum aluno em processo de exame sob sua responsabilidade.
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
