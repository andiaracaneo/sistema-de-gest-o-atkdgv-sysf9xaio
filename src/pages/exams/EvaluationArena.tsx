import { useParams, useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Star, CheckCircle2, User } from 'lucide-react'
import { EvaluationCategory } from '@/types'

const CATEGORIES: EvaluationCategory[] = ['Poomsae', 'Chute', 'Defesa', 'Sambô', 'Geral']

export default function EvaluationArena() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { exams, user, evaluateExamArenaItem } = useAppStore()

  const exam = exams.find((e) => e.id === id)
  if (!exam || !user) return null

  const evaluations = exam.arenaEvaluations || {}
  const completedCount = Object.keys(evaluations).length
  const progress = (completedCount / CATEGORIES.length) * 100
  const isComplete = completedCount === CATEGORIES.length

  const handleScore = (cat: EvaluationCategory, score: number) => {
    evaluateExamArenaItem(exam.id, cat, score, '', user.name)
  }

  if (isComplete) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-10 pt-20 text-center animate-fade-in-up">
        <div className="bg-green-100 p-6 rounded-full inline-block mb-4 shadow-sm">
          <CheckCircle2 className="w-20 h-20 text-green-600" />
        </div>
        <h2 className="text-4xl font-bold text-slate-800 tracking-tight">Avaliação Concluída!</h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mt-4">
          Todas as 5 áreas técnicas foram validadas com sucesso. O sistema liberou automaticamente a
          etapa de pagamento para o aluno.
        </p>
        <div className="pt-8">
          <Button size="lg" className="px-8 text-lg" onClick={() => navigate('/exames')}>
            Voltar aos Exames
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10 animate-fade-in-up">
      <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-100 p-3 rounded-full">
            <User className="w-6 h-6 text-indigo-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{exam.studentName}</h2>
            <p className="text-sm text-slate-500 font-medium">
              Faixa Atual: <span className="font-bold">{exam.currentBelt}</span> ➔ Alvo:{' '}
              <span className="font-bold text-indigo-700">{exam.targetBelt}</span>
            </p>
          </div>
        </div>
        <div className="text-right w-48 hidden sm:block">
          <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
            <span>Progresso da Arena</span>
            <span>
              {completedCount} / {CATEGORIES.length}
            </span>
          </div>
          <Progress value={progress} className="h-2.5 bg-slate-100 [&>div]:bg-indigo-600" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => {
          const currentScore = evaluations[cat]?.score || 0
          return (
            <Card
              key={cat}
              className={`relative overflow-hidden transition-all duration-300 ${currentScore > 0 ? 'border-green-300 shadow-md bg-green-50/10' : 'border-slate-200 hover:border-indigo-300 hover:shadow-md'}`}
            >
              {currentScore > 0 && (
                <div className="absolute top-0 right-0 bg-green-500 text-white p-1 rounded-bl-lg">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              )}
              <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                <h3 className="text-lg font-bold text-slate-700 tracking-tight">{cat}</h3>
                <div className="flex gap-1.5 justify-center w-full">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleScore(cat, star)}
                      className="transition-transform hover:scale-125 focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 ${star <= currentScore ? 'fill-yellow-400 text-yellow-500 drop-shadow-sm' : 'fill-slate-100 text-slate-300'}`}
                      />
                    </button>
                  ))}
                </div>
                {currentScore > 0 ? (
                  <span className="text-xs font-bold text-green-700 bg-green-100 px-3 py-1 rounded-md animate-in zoom-in">
                    Avaliado: {currentScore} Estrelas
                  </span>
                ) : (
                  <span className="text-xs text-slate-400 font-medium">Aguardando Nota</span>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
