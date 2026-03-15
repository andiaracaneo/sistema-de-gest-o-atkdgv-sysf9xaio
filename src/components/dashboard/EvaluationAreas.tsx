import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { CheckCircle2, Circle, Trophy } from 'lucide-react'
import { EvaluationArea } from '@/types'
import { toast } from '@/hooks/use-toast'

const areas: { id: EvaluationArea; label: string; desc: string }[] = [
  { id: 'Poomsae', label: 'Formas (Poomsae)', desc: 'Domínio das formas fundamentais' },
  { id: 'Kicks', label: 'Chutes (Kicks)', desc: 'Técnica e precisão dos chutes' },
  { id: 'Self-defense', label: 'Defesa Pessoal', desc: 'Técnicas de imobilização e esquiva' },
  { id: 'Sambo', label: 'Luta (Sambo/Kyorugi)', desc: 'Combate e aplicação prática' },
  { id: 'General Knowledge', label: 'Conhecimento Geral', desc: 'História, filosofia e regras' },
]

export function EvaluationAreas() {
  const { user, completeEvaluation } = useAppStore()
  if (!user || !user.gamification) return null
  const { evaluations } = user.gamification

  const completedCount = areas.filter((a) => evaluations[a.id]).length
  const progress = (completedCount / areas.length) * 100

  const handleComplete = (id: EvaluationArea) => {
    completeEvaluation(user.id, id)
    toast({ title: 'Área Concluída!', description: '+100 Pontos adicionados ao seu perfil!' })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Trophy className="w-5 h-5 text-amber-500" />
          Sistema de Avaliação
        </CardTitle>
        <CardDescription>
          Complete as 5 áreas em qualquer ordem para ganhar a badge especial e avançar.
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
            const isDone = !!evaluations[a.id]
            return (
              <div
                key={a.id}
                className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${isDone ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-200 hover:border-slate-300'}`}
              >
                <div className="flex flex-col pr-4">
                  <span
                    className={`font-semibold text-sm ${isDone ? 'text-green-800' : 'text-slate-700'}`}
                  >
                    {a.label}
                  </span>
                  <span className="text-xs text-slate-500 mt-0.5">{a.desc}</span>
                </div>
                <Button
                  size="sm"
                  variant={isDone ? 'ghost' : 'outline'}
                  disabled={isDone}
                  onClick={() => handleComplete(a.id)}
                  className={`shrink-0 ${isDone ? 'text-green-600 hover:text-green-700 bg-transparent' : ''}`}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <>
                      <Circle className="w-4 h-4 mr-2" /> Avaliar
                    </>
                  )}
                </Button>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
