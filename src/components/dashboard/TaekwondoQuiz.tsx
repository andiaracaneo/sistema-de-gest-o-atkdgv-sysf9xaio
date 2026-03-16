import { useState, useMemo } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Flame, BrainCircuit, Check, X, Trophy } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { QUIZ_QUESTIONS } from './quizData'

export function TaekwondoQuiz() {
  const { user, answerQuiz } = useAppStore()
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)

  if (!user || !user.gamification) return null
  const { quizStreak, lastQuizDate } = user.gamification

  // Implement 1-attempt-per-day logic specifically
  const todayStr = new Date().toISOString().split('T')[0]
  const alreadyAnswered = lastQuizDate === todayStr

  // Use a pseudo-random daily question based on the day to ensure it's "1 per day"
  const dailyQuestionIndex = useMemo(() => {
    const dayOfYear = Math.floor(
      (new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
        1000 /
        60 /
        60 /
        24,
    )
    return dayOfYear % QUIZ_QUESTIONS.length
  }, [])

  const q = QUIZ_QUESTIONS[dailyQuestionIndex]

  const handleSelect = (idx: number) => {
    if (feedback !== null || alreadyAnswered) return
    setSelected(idx)

    const isCorrect = idx === q.a
    setFeedback(isCorrect ? 'correct' : 'wrong')

    setTimeout(() => {
      answerQuiz(user.id, isCorrect, q.id)
      if (isCorrect) {
        if (quizStreak === 4)
          toast({
            title: 'Streak de 5 alcançado!',
            description: '+30 Pontos Bônus!',
            className: 'bg-orange-500 text-white',
          })
        else toast({ title: 'Resposta Certa!', description: '+10 Pontos' })
      } else {
        toast({
          title: 'Resposta Errada',
          description: 'A pergunta foi salva no Painel de Aprendizado para revisão.',
          variant: 'destructive',
        })
      }
      setFeedback(null)
      setSelected(null)
    }, 1800)
  }

  if (alreadyAnswered) {
    return (
      <Card className="relative overflow-hidden flex flex-col h-full bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Trophy className="w-32 h-32 text-green-900" />
        </div>
        <CardContent className="flex-1 flex flex-col items-center justify-center text-center py-10 z-10">
          <div className="bg-green-100 p-4 rounded-full mb-4 shadow-sm">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-green-800 mb-2">Quiz diário concluído!</h3>
          <p className="text-sm text-green-700 max-w-[250px]">
            Você já testou seus conhecimentos hoje. Volte amanhã para um novo desafio (1 tentativa
            por dia) e ganhar mais pontos!
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="relative overflow-hidden flex flex-col h-full">
      <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
        <BrainCircuit className="w-32 h-32" />
      </div>
      <CardHeader>
        <div className="flex justify-between items-center z-10 relative">
          <CardTitle className="text-lg flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-primary" />
            Quiz Interativo Diário
          </CardTitle>
          <Badge variant="secondary" className="bg-orange-100 text-orange-700 flex gap-1">
            <Flame className="w-3 h-3" /> Streak: {quizStreak}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex-1 z-10 relative pb-6">
        <h3 className="text-lg font-medium leading-snug min-h-[60px] text-slate-800">{q.q}</h3>
        <div className="grid gap-2">
          {q.options.map((opt, i) => {
            let btnClass = ''
            if (feedback && selected === i) {
              btnClass =
                feedback === 'correct'
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-red-500 hover:bg-red-600 text-white'
            } else if (feedback && i === q.a) {
              btnClass = 'bg-green-100 border-green-500 text-green-800'
            }

            return (
              <Button
                key={i}
                variant={selected === i ? 'default' : 'outline'}
                className={`justify-start h-auto py-3 px-4 whitespace-normal text-left ${btnClass}`}
                onClick={() => handleSelect(i)}
                disabled={!!feedback}
              >
                {opt}
                {feedback && i === q.a && <Check className="ml-auto shrink-0 w-4 h-4" />}
                {feedback && selected === i && feedback === 'wrong' && (
                  <X className="ml-auto shrink-0 w-4 h-4" />
                )}
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
