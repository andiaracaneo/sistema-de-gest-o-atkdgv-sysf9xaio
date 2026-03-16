import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { CheckCircle2, Clock, Trophy } from 'lucide-react'
import { EvaluationArea } from '@/types'

const areas: { id: EvaluationArea; label: string; desc: string }[] = [
  { id: 'Poomsae', label: 'Formas (Poomsae)', desc: 'Domínio das formas fundamentais' },
  { id: 'Kicks', label: 'Chutes (Kicks)', desc: 'Técnica e precisão dos chutes' },
  { id: 'Self-defense', label: 'Defesa Pessoal', desc: 'Técnicas de imobilização e esquiva' },
  { id: 'Sambo', label: 'Luta (Sambo/Kyorugi)', desc: 'Combate e aplicação prática' },
  { id: 'General Knowledge', label: 'Conhecimento Geral', desc: 'História, filosofia e regras' },
]

export function EvaluationAreas() {
  const { user } = useAppStore()
  if (!user || !user.gamification) return null
  const { evaluations } = user.gamification

  const completedCount = areas.filter((a) => !!evaluations[a.id]).length
  const progress = (completedCount / areas.length) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Trophy className="w-5 h-5 text-amber-500" />
          Sistema de Avaliação
        </CardTitle>
        <CardDescription>
          Acompanhe suas áreas de conhecimento. Apenas o professor pode autorizar a conclusão para
          desbloquear a Badge Especial.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-medium text-slate-600">
            <span>Progresso Geral</span>
            <span>{completedCount} / 5</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="grid gap-3">
          {areas.map((a) => {
            const completionDate = evaluations[a.id]
            const isDone = !!completionDate
            return (
              <div
                key={a.id}
                className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                  isDone
                    ? 'bg-green-50 border-green-200'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex flex-col pr-4">
                  <span
                    className={`font-semibold text-sm ${
                      isDone ? 'text-green-800' : 'text-slate-700'
                    }`}
                  >
                    {a.label}
                  </span>
                  <span className="text-xs text-slate-500 mt-0.5">{a.desc}</span>
                </div>
                <div className="shrink-0 text-right">
                  {isDone ? (
                    <div className="flex flex-col items-end text-green-700">
                      <span className="flex items-center gap-1 font-semibold text-sm">
                        <CheckCircle2 className="w-4 h-4" /> Concluída
                      </span>
                      <span className="text-[10px] text-green-600/80 font-medium mt-0.5">
                        em {new Date(completionDate as string).toLocaleDateString()}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-amber-600 bg-amber-50 px-2.5 py-1.5 rounded-md border border-amber-200 text-xs font-semibold shadow-sm">
                      <Clock className="w-3.5 h-3.5" /> Aguardando Professor
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
