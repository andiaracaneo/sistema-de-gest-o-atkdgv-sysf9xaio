import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { BookOpen, Lightbulb, CheckCircle2 } from 'lucide-react'
import { QUIZ_QUESTIONS } from './quizData'

export function LearningPanel() {
  const { user } = useAppStore()

  if (!user || !user.gamification) return null

  const incorrectIds = user.gamification.incorrectQuizzes || []
  const incorrectQuestions = QUIZ_QUESTIONS.filter((q) => incorrectIds.includes(q.id))

  if (incorrectQuestions.length === 0) {
    return (
      <Card className="bg-green-50/50 border-green-100 shadow-sm">
        <CardContent className="flex flex-col items-center justify-center py-8 text-center space-y-3">
          <div className="bg-green-100 p-3 rounded-full">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <h3 className="font-semibold text-green-800 text-lg">Painel de Aprendizado</h3>
            <p className="text-sm text-green-600/80 mt-1 max-w-sm mx-auto">
              Você não tem perguntas para revisar. Excelente trabalho nos quizzes! Continue
              praticando para manter o ritmo.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-indigo-100 shadow-sm relative overflow-hidden">
      <div className="absolute -right-10 -top-10 opacity-5">
        <BookOpen className="w-48 h-48" />
      </div>
      <CardHeader className="bg-indigo-50/50 border-b border-indigo-50 pb-4 relative z-10">
        <CardTitle className="flex items-center gap-2 text-indigo-900">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          Painel de Aprendizado
        </CardTitle>
        <CardDescription className="text-indigo-700/80">
          Revise as perguntas que você errou nos quizzes e aprenda com as explicações detalhadas
          para evoluir seu conhecimento.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-4 relative z-10">
        {incorrectQuestions.map((q) => (
          <div
            key={q.id}
            className="border border-slate-200 rounded-lg p-5 bg-white relative overflow-hidden shadow-sm transition-all hover:border-indigo-200"
          >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500" />
            <h4 className="font-medium text-slate-800 mb-3 text-lg leading-snug">{q.q}</h4>
            <div className="text-sm mb-4 bg-slate-50 p-2.5 rounded-md inline-flex items-center border border-slate-100">
              <span className="font-semibold text-slate-600 mr-2">Resposta Correta: </span>
              <span className="text-green-700 bg-green-100 px-2.5 py-0.5 rounded font-bold border border-green-200">
                {q.options[q.a]}
              </span>
            </div>
            <div className="bg-amber-50/50 p-4 rounded-md border border-amber-100/50 flex gap-3 items-start">
              <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-bold text-amber-700/80 uppercase tracking-wider mb-1">
                  Explicação Detalhada
                </span>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  {q.explanation}
                </p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
