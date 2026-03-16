import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { Award, CheckCircle2, ChevronRight, CircleDashed } from 'lucide-react'
import { ExamMirrorDialog } from '@/components/dashboard/ExamMirrorDialog'

export const orderedBelts = [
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

export const getNextBelt = (current: string) => {
  const idx = orderedBelts.indexOf(current)
  if (idx === -1 || idx === orderedBelts.length - 1) return current
  return orderedBelts[idx + 1]
}

export default function Exames() {
  const { user, exams } = useAppStore()
  const navigate = useNavigate()

  if (!user) return null

  if (user.role === 'student') {
    const myExams = exams.filter((e) => e.studentId === user.id)
    const activeExam = myExams.find((e) => e.status !== 'approved' && e.status !== 'rejected')

    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up pb-10">
        <h2 className="text-3xl font-bold tracking-tight text-slate-800">Meu Exame de Faixa</h2>

        {!activeExam ? (
          <Card className="bg-indigo-50 border-indigo-100 shadow-sm overflow-hidden relative">
            <div className="absolute -right-6 -top-6 opacity-10">
              <Award className="w-40 h-40" />
            </div>
            <CardContent className="py-12 text-center space-y-4 relative z-10">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-sm mb-4">
                <Award className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-bold text-indigo-900">Avaliação Contínua Ativa</h3>
              <p className="text-indigo-700 max-w-md mx-auto font-medium">
                Você já está inserido na fila de avaliação contínua do seu professor (Arena de
                Avaliação). Continue treinando firme, as avaliações ocorrem durante as aulas!
              </p>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-sm">
            <CardHeader className="border-b bg-slate-50/50 pb-4">
              <CardTitle className="text-xl">Status da Graduação Atual</CardTitle>
              <CardDescription>Acompanhe o progresso da sua transição de faixa.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">
              <div className="flex items-center justify-center gap-4 sm:gap-8 p-6 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-center">
                  <p className="text-xs sm:text-sm text-slate-500 font-bold uppercase tracking-wider mb-2">
                    Faixa Atual
                  </p>
                  <div className="px-4 py-2 bg-white border-2 border-slate-200 rounded-md font-bold text-slate-800 shadow-sm">
                    {activeExam.currentBelt}
                  </div>
                </div>
                <ChevronRight className="w-8 h-8 text-slate-300" />
                <div className="text-center">
                  <p className="text-xs sm:text-sm text-indigo-500 font-bold uppercase tracking-wider mb-2">
                    Próxima Faixa
                  </p>
                  <div className="px-4 py-2 bg-indigo-50 border-2 border-indigo-200 rounded-md font-bold text-indigo-800 shadow-sm">
                    {activeExam.targetBelt}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-slate-800 text-lg">Etapas do Exame</h4>
                <div className="space-y-3">
                  <StatusStep
                    label="Avaliação Prática (Arena do Mestre)"
                    active={activeExam.status === 'evaluating'}
                    done={[
                      'authorized_for_payment',
                      'payment_under_review',
                      'theory_unlocked',
                      'theory_done',
                      'evaluated',
                      'approved',
                    ].includes(activeExam.status)}
                  />
                  <StatusStep
                    label="Liberação e Pagamento da Taxa"
                    active={['authorized_for_payment', 'payment_under_review'].includes(
                      activeExam.status,
                    )}
                    done={['theory_unlocked', 'theory_done', 'evaluated', 'approved'].includes(
                      activeExam.status,
                    )}
                    action={
                      activeExam.status === 'authorized_for_payment'
                        ? () => navigate('/financeiro')
                        : undefined
                    }
                    actionLabel="Pagar Taxa"
                  />
                  <StatusStep
                    label="Exame Teórico Online"
                    active={activeExam.status === 'theory_unlocked'}
                    done={['theory_done', 'evaluated', 'approved'].includes(activeExam.status)}
                    action={
                      activeExam.status === 'theory_unlocked'
                        ? () => navigate(`/exames/teorico/${activeExam.id}`)
                        : undefined
                    }
                    actionLabel="Iniciar Prova"
                    extra={
                      ['theory_done', 'evaluated', 'approved'].includes(activeExam.status) && (
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-green-800 bg-green-100 px-2.5 py-1 rounded">
                            Nota: {activeExam.theoreticalScore}%
                          </span>
                          <ExamMirrorDialog exam={activeExam}>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-green-300 text-green-800 hover:bg-green-100 bg-white"
                            >
                              Ver Espelho da Prova
                            </Button>
                          </ExamMirrorDialog>
                        </div>
                      )
                    }
                  />
                  <StatusStep
                    label="Aprovação Final da Mestra"
                    active={
                      activeExam.status === 'theory_done' || activeExam.status === 'evaluated'
                    }
                    done={activeExam.status === 'approved'}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  const relevantExams = exams.filter(
    (e) =>
      user.role === 'admin' ||
      user.role === 'master' ||
      (user.role === 'teacher' && e.status !== 'approved' && e.status !== 'rejected'),
  )

  return (
    <div className="space-y-6 animate-fade-in-up max-w-5xl mx-auto pb-10">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-slate-800">Gestão de Exames</h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Exames em Andamento</CardTitle>
        </CardHeader>
        <CardContent>
          {relevantExams.length === 0 ? (
            <div className="text-slate-500 text-center py-10 bg-slate-50 rounded-lg border border-dashed">
              Nenhum exame ativo no momento.
            </div>
          ) : (
            <div className="space-y-3">
              {relevantExams.map((e) => (
                <div
                  key={e.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-primary/30 transition-colors bg-white shadow-sm gap-4"
                >
                  <div>
                    <p className="font-bold text-slate-800 text-lg">{e.studentName}</p>
                    <p className="text-sm text-slate-500 font-medium mt-0.5">
                      {e.currentBelt} ➔ <span className="text-indigo-600">{e.targetBelt}</span>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                      {e.status.replace(/_/g, ' ')}
                    </Badge>
                    {e.status === 'evaluating' && (
                      <Button
                        size="sm"
                        onClick={() => navigate(`/exames/arena/${e.id}`)}
                        className="bg-amber-500 hover:bg-amber-600 text-white shadow-sm"
                      >
                        Continuar Arena
                      </Button>
                    )}
                    {e.status === 'theory_done' &&
                      (user.role === 'teacher' || user.role === 'master') && (
                        <Button
                          size="sm"
                          onClick={() => navigate(`/exames/mestre`)}
                          className="bg-indigo-600 hover:bg-indigo-700 shadow-sm"
                        >
                          Avaliação Final
                        </Button>
                      )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function StatusStep({
  label,
  active,
  done,
  action,
  actionLabel,
  extra,
}: {
  label: string
  active: boolean
  done: boolean
  action?: () => void
  actionLabel?: string
  extra?: React.ReactNode
}) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border transition-all ${active ? 'border-primary bg-primary/5 shadow-sm' : done ? 'border-green-200 bg-green-50/50' : 'border-slate-100 bg-slate-50 opacity-60'}`}
    >
      <div className="flex items-center gap-3">
        {done ? (
          <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
        ) : active ? (
          <CircleDashed className="w-6 h-6 text-primary animate-spin shrink-0" />
        ) : (
          <div
            className={`w-6 h-6 rounded-full border-2 shrink-0 ${active ? 'border-primary' : 'border-slate-300'}`}
          />
        )}
        <span
          className={`font-semibold text-sm sm:text-base ${active ? 'text-primary' : done ? 'text-green-800' : 'text-slate-500'}`}
        >
          {label}
        </span>
      </div>
      <div className="flex items-center gap-3 mt-3 sm:mt-0">
        {extra}
        {action && (
          <Button size="sm" onClick={action} className={`${active ? 'bg-primary shadow-sm' : ''}`}>
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  )
}
