import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Flame, BrainCircuit, Check, X } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

const questions = [
  { q: "Qual a tradução da palavra 'Tae'?", options: ['Mão', 'Pé', 'Caminho', 'Espírito'], a: 1 },
  {
    q: 'Em qual país o Taekwondo foi criado?',
    options: ['Japão', 'China', 'Coreia', 'Tailândia'],
    a: 2,
  },
  {
    q: "Como se diz 'Obrigado' em coreano no Dojang?",
    options: ['Kamsahamnida', 'Sayonara', 'Arigato', 'Charyot'],
    a: 0,
  },
  {
    q: "O que significa 'Dojang'?",
    options: ['Uniforme', 'Professor', 'Local de treino', 'Chute'],
    a: 2,
  },
  {
    q: 'Qual a contagem correta para o número 3 em coreano?',
    options: ['Hana', 'Dul', 'Set', 'Net'],
    a: 2,
  },
]

export function TaekwondoQuiz() {
  const { user, answerQuiz } = useAppStore()
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)

  if (!user || !user.gamification) return null
  const { quizStreak } = user.gamification

  const handleAnswer = () => {
    if (selected === null) return
    const isCorrect = selected === questions[current].a
    setFeedback(isCorrect ? 'correct' : 'wrong')

    setTimeout(() => {
      answerQuiz(user.id, isCorrect)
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
          description: 'O seu streak foi zerado.',
          variant: 'destructive',
        })
      }

      setFeedback(null)
      setSelected(null)
      setCurrent((p) => (p + 1) % questions.length)
    }, 1500)
  }

  const q = questions[current]

  return (
    <Card className="relative overflow-hidden flex flex-col h-full">
      <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
        <BrainCircuit className="w-32 h-32" />
      </div>
      <CardHeader>
        <div className="flex justify-between items-center z-10 relative">
          <CardTitle className="text-lg flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-primary" />
            Quiz Interativo
          </CardTitle>
          <Badge variant="secondary" className="bg-orange-100 text-orange-700 flex gap-1">
            <Flame className="w-3 h-3" /> Streak: {quizStreak}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex-1 z-10 relative">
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
                onClick={() => !feedback && setSelected(i)}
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
      <CardFooter className="z-10 relative border-t pt-4">
        <Button
          className="w-full"
          disabled={selected === null || !!feedback}
          onClick={handleAnswer}
        >
          Confirmar Resposta
        </Button>
      </CardFooter>
    </Card>
  )
}
