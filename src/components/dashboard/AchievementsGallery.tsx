import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import {
  Activity,
  Zap,
  Shield,
  Swords,
  BookOpen,
  Trophy,
  Check,
  Star,
  CheckCircle2,
  Clock,
  History,
  FileText,
} from 'lucide-react'
import { EvaluationArea } from '@/types'
import { PaymentInline } from './PaymentInline'
import { TheoryExamInline } from './TheoryExamInline'
import { ExamMirrorDialog } from './ExamMirrorDialog'

const AREAS: { id: EvaluationArea; label: string; icon: any; color: string; bg: string }[] = [
  {
    id: 'Poomsae',
    label: 'Poomsae',
    icon: Activity,
    color: 'text-blue-500',
    bg: 'bg-blue-100 border-blue-300',
  },
  {
    id: 'Chute',
    label: 'Chutes',
    icon: Zap,
    color: 'text-red-500',
    bg: 'bg-red-100 border-red-300',
  },
  {
    id: 'Defesa',
    label: 'Defesa',
    icon: Shield,
    color: 'text-emerald-500',
    bg: 'bg-emerald-100 border-emerald-300',
  },
  {
    id: 'Sambô',
    label: 'Luta',
    icon: Swords,
    color: 'text-orange-500',
    bg: 'bg-orange-100 border-orange-300',
  },
  {
    id: 'Geral',
    label: 'Teoria',
    icon: BookOpen,
    color: 'text-purple-500',
    bg: 'bg-purple-100 border-purple-300',
  },
]

export function AchievementsGallery() {
  const { user, exams } = useAppStore()
  const [takeExam, setTakeExam] = useState(false)

  if (!user) return null

  const myExams = exams.filter((e) => e.studentId === user.id)
  const activeExam = myExams.find((e) => e.status !== 'approved' && e.status !== 'rejected')
  const approvedExams = myExams
    .filter((e) => e.status === 'approved')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const evaluations = activeExam?.arenaEvaluations || {}

  const renderStatusContent = () => {
    if (!activeExam) return null

    switch (activeExam.status) {
      case 'evaluating':
      case 'pending_technical_approval': {
        const count = Object.keys(evaluations).length
        return (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 flex items-center gap-4">
            <Clock className="w-8 h-8 text-slate-400" />
            <div>
              <p className="font-bold text-slate-700">Avaliação Técnica em Andamento</p>
              <p className="text-sm text-slate-500">
                Sua Mestra validou {count} de 5 itens necessários.
              </p>
            </div>
          </div>
        )
      }
      case 'authorized_for_payment':
        return <PaymentInline examId={activeExam.id} />
      case 'payment_under_review':
        return (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 flex items-center gap-4">
            <Clock className="w-8 h-8 text-amber-500" />
            <div>
              <p className="font-bold text-amber-800">Pagamento em Análise</p>
              <p className="text-sm text-amber-700">
                Seu comprovante foi enviado. Aguarde a liberação da Missão Final pelo
                administrativo.
              </p>
            </div>
          </div>
        )
      case 'theory_unlocked':
        if (takeExam)
          return <TheoryExamInline examId={activeExam.id} onComplete={() => setTakeExam(false)} />
        return (
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-bold text-indigo-900 text-lg">Missão Final Desbloqueada!</p>
              <p className="text-sm text-indigo-700 font-medium mt-1">
                Conclua o exame teórico digital para prosseguir.
              </p>
            </div>
            <Button
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 shadow-md w-full sm:w-auto"
              onClick={() => setTakeExam(true)}
            >
              Iniciar Missão Final
            </Button>
          </div>
        )
      case 'theory_done':
      case 'evaluated':
        return (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="w-10 h-10 text-green-500 shrink-0" />
              <div>
                <p className="font-bold text-green-800 text-lg tracking-tight">
                  Missão Final Concluída!
                </p>
                <p className="text-sm text-green-700 font-medium">
                  Aguardando a homologação final da Mestra.
                </p>
              </div>
            </div>
            <ExamMirrorDialog exam={activeExam}>
              <Button
                variant="outline"
                className="border-green-300 text-green-800 hover:bg-green-100 bg-white"
              >
                <FileText className="w-4 h-4 mr-2" /> Ver Espelho
              </Button>
            </ExamMirrorDialog>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <Card className="border-slate-200 shadow-sm overflow-hidden mb-6">
      <CardContent className="p-6 sm:p-10">
        <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 p-3 rounded-full">
              <Trophy className="w-6 h-6 text-amber-600" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
              Galeria de Conquistas
            </h2>
          </div>
        </div>

        {approvedExams.length > 0 && (
          <div className="mb-10 space-y-4">
            <h3 className="font-bold text-slate-700 flex items-center gap-2">
              <History className="w-5 h-5 text-slate-400" /> Histórico de Graduações (Portfólio
              Técnico)
            </h3>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin p-1">
              {approvedExams.map((exam, index) => (
                <ExamMirrorDialog key={exam.id} exam={exam}>
                  <div
                    className="cursor-pointer group flex flex-col items-center min-w-[140px] p-5 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 100}ms`, fillMode: 'both' }}
                  >
                    <div className="relative mb-3">
                      <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-3 rounded-full group-hover:scale-110 transition-transform duration-300 shadow-inner">
                        <Trophy className="w-8 h-8 text-indigo-600" />
                      </div>
                      {(exam.theoreticalScore !== undefined || exam.theoreticalAnswers) && (
                        <div
                          className="absolute -bottom-2 -right-2 bg-emerald-500 rounded-full p-1.5 border-2 border-white shadow-sm z-10 animate-in zoom-in"
                          title="Prova Teórica Vinculada"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1.5">
                      Conquista
                    </span>
                    <span className="font-black text-slate-800 text-center leading-tight mb-1">
                      {exam.targetBelt}
                    </span>
                    <span className="text-xs text-slate-500 font-medium mb-3">
                      {new Date(exam.date).toLocaleDateString('pt-BR')}
                    </span>
                    <Badge
                      variant="outline"
                      className="text-[10px] bg-slate-50 border-indigo-200 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors"
                    >
                      Ver Detalhes
                    </Badge>
                  </div>
                </ExamMirrorDialog>
              ))}
            </div>
          </div>
        )}

        <div className="relative pl-6 sm:pl-8 border-l-[3px] border-slate-200 ml-2 space-y-12 pb-4">
          <div className="relative animate-in fade-in slide-in-from-left-4">
            <div className="absolute -left-[35px] sm:-left-[43px] bg-slate-200 p-1.5 rounded-full border-4 border-white shadow-sm">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm max-w-sm">
              <Badge variant="secondary" className="mb-2 bg-slate-100 text-slate-600">
                Faixa Atual
              </Badge>
              <h3 className="text-xl font-bold text-slate-800">{user.belt}</h3>
            </div>
          </div>

          {activeExam && (
            <div className="relative animate-in fade-in slide-in-from-left-4 duration-500 delay-150 fill-mode-both">
              <div className="absolute -left-[35px] sm:-left-[43px] bg-indigo-600 p-1.5 rounded-full border-4 border-white shadow-md z-10">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-white animate-pulse" />
              </div>

              <div className="bg-white border-2 border-indigo-100 rounded-2xl p-5 sm:p-8 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-bl-full -z-10" />

                <Badge className="mb-3 bg-indigo-100 text-indigo-800 hover:bg-indigo-100 border-none px-3 py-1">
                  Missão Ativa
                </Badge>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-2">
                  Faixa {activeExam.targetBelt}
                </h3>
                <p className="text-slate-500 text-sm font-medium mb-8">
                  Acompanhe as validações técnicas e desbloqueie as etapas finais.
                </p>

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-6 mb-10">
                  {AREAS.map((area) => {
                    const isUnlocked =
                      !!evaluations[area.id] ||
                      activeExam.status === 'theory_unlocked' ||
                      activeExam.status === 'theory_done' ||
                      activeExam.status === 'payment_under_review' ||
                      activeExam.status === 'authorized_for_payment'
                    const Icon = area.icon

                    return (
                      <Tooltip key={area.id}>
                        <TooltipTrigger asChild>
                          <div
                            className={`flex flex-col items-center gap-2 transition-all duration-500 ${isUnlocked ? 'hover:-translate-y-1' : 'grayscale opacity-40'}`}
                          >
                            <div
                              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center border-4 shadow-sm transition-colors duration-500 ${isUnlocked ? area.bg : 'bg-slate-100 border-slate-200'}`}
                            >
                              <Icon
                                className={`w-6 h-6 sm:w-7 sm:h-7 ${isUnlocked ? area.color : 'text-slate-400'}`}
                              />
                            </div>
                            <p
                              className={`text-[10px] sm:text-xs font-bold text-center leading-tight ${isUnlocked ? 'text-slate-800' : 'text-slate-500'}`}
                            >
                              {area.label}
                            </p>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="font-bold">{area.label}</p>
                          <p className="text-xs">
                            {isUnlocked ? 'Validado pela Mestra' : 'Aguardando Avaliação'}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    )
                  })}
                </div>

                <div className="mt-4">{renderStatusContent()}</div>
              </div>
            </div>
          )}

          {!activeExam && (
            <div className="relative animate-in fade-in slide-in-from-left-4 duration-500 delay-150 fill-mode-both">
              <div className="absolute -left-[35px] sm:-left-[43px] bg-slate-100 p-1.5 rounded-full border-4 border-white z-10">
                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-slate-300" />
              </div>
              <div className="bg-slate-50 border border-slate-200 border-dashed rounded-xl p-6 text-center text-slate-500 max-w-sm">
                Nenhuma avaliação em andamento no momento.
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
