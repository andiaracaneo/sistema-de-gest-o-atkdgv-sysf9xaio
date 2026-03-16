import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star, Zap, CheckCircle, Shield, Brain, XCircle } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'

const KIDS_QUIZ_QUESTIONS = [
  {
    q: 'Qual a cor da primeira faixa no Taekwondo?',
    options: ['Preta', 'Amarela', 'Branca'],
    a: 2,
  },
  {
    q: 'Para que treinamos Taekwondo?',
    options: [
      'Para nos defender e ser saudáveis',
      'Para brigar na escola',
      'Para quebrar os brinquedos',
    ],
    a: 0,
  },
  {
    q: 'O que fazemos ao entrar no Dojang (sala de treino)?',
    options: ['Corremos muito', 'Cumprimentamos', 'Dormimos no tatame'],
    a: 1,
  },
  {
    q: 'Como devemos tratar o professor e os colegas?',
    options: ['Com raiva', 'Com muito respeito', 'Não importam'],
    a: 1,
  },
  {
    q: 'O Taekwondo é uma arte marcial famosa pelos seus...',
    options: ['Chutes muito altos e fortes', 'Pulos na piscina', 'Gritos no escuro'],
    a: 0,
  },
]

export function LittleMasterMissions() {
  const { user, answerKidsQuiz } = useAppStore()
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)

  const todayStr = new Date().toISOString().split('T')[0]
  const dayNumber = new Date().getDate()
  const qIndex = dayNumber % KIDS_QUIZ_QUESTIONS.length
  const question = KIDS_QUIZ_QUESTIONS[qIndex]

  const alreadyAnswered = user?.gamification?.kidsQuizDate === todayStr

  const handleAnswer = (idx: number) => {
    if (alreadyAnswered || feedback !== null || !user) return
    setSelected(idx)
    const isCorrect = idx === question.a
    setFeedback(isCorrect ? 'correct' : 'wrong')

    setTimeout(() => {
      answerKidsQuiz(user.id, todayStr, isCorrect ? 20 : 5)
      setFeedback(null)
      setSelected(null)
    }, 2000)
  }

  const energyLevel = Math.min(
    3,
    Math.max(1, Math.floor((user?.gamification?.points || 0) / 100) + 1),
  )

  return (
    <Card className="border-4 border-amber-300 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-b from-amber-50 to-orange-50/50">
      <CardHeader className="bg-amber-400 pb-6 pt-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-20 -mr-6 -mt-6">
          <Shield className="w-32 h-32 text-amber-900" />
        </div>
        <CardTitle className="text-3xl sm:text-4xl font-black text-amber-900 tracking-wider uppercase drop-shadow-md relative z-10">
          🌟 Pequeno Mestre 🌟
        </CardTitle>
        <p className="text-amber-800 font-bold mt-2 relative z-10">
          Complete missões para ganhar energia!
        </p>
      </CardHeader>
      <CardContent className="pt-8 space-y-8 px-4 sm:px-8 pb-10">
        <div className="flex flex-col items-center bg-white p-6 rounded-2xl border-4 border-amber-200 shadow-sm relative -mt-12 z-20">
          <span className="font-black text-amber-700 mb-3 uppercase text-sm tracking-widest bg-amber-100 px-4 py-1 rounded-full">
            Seu Nível de Energia
          </span>
          <div className="flex gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative">
                <Star className="w-14 h-14 sm:w-16 sm:h-16 text-slate-200 fill-slate-100" />
                <Star
                  className={`w-14 h-14 sm:w-16 sm:h-16 text-yellow-500 fill-yellow-400 absolute top-0 left-0 drop-shadow-md ${i <= energyLevel ? 'animate-pulse' : 'opacity-0'}`}
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {!alreadyAnswered ? (
            <div className="bg-white p-6 rounded-2xl border-4 border-amber-200 shadow-sm animate-in zoom-in duration-500">
              <h4 className="font-black text-amber-900 text-xl mb-4 flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-500 fill-purple-500" />
                Desafio do Dia!
              </h4>
              <p className="text-lg font-bold text-slate-800 mb-4">{question.q}</p>
              <div className="space-y-3">
                {question.options.map((opt, i) => {
                  let btnClass =
                    'bg-slate-50 hover:bg-slate-100 border-2 border-slate-200 text-slate-700'
                  if (feedback) {
                    if (i === question.a) btnClass = 'bg-green-100 border-green-500 text-green-800'
                    else if (i === selected) btnClass = 'bg-red-100 border-red-500 text-red-800'
                    else btnClass = 'opacity-50'
                  }

                  return (
                    <Button
                      key={i}
                      variant="outline"
                      className={`w-full justify-start h-auto py-3 px-4 text-left whitespace-normal rounded-xl text-base font-bold transition-all ${btnClass}`}
                      onClick={() => handleAnswer(i)}
                      disabled={!!feedback}
                    >
                      <span className="flex-1">{opt}</span>
                      {feedback && i === question.a && (
                        <CheckCircle className="shrink-0 w-6 h-6 text-green-600" />
                      )}
                      {feedback && selected === i && i !== question.a && (
                        <XCircle className="shrink-0 w-6 h-6 text-red-600" />
                      )}
                    </Button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="bg-green-100 p-6 rounded-2xl border-4 border-green-400 shadow-sm text-center animate-in zoom-in duration-500">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-3" />
              <h4 className="font-black text-green-800 text-2xl mb-1">Mito!</h4>
              <p className="text-green-700 font-bold">
                Você já respondeu o Desafio do Dia hoje. Volte amanhã para ganhar mais energia!
              </p>
            </div>
          )}

          <div className="space-y-4">
            <h4 className="font-black text-amber-900 text-xl flex items-center gap-2">
              <Zap className="w-6 h-6 text-orange-500 fill-orange-500" />
              Missões Físicas:
            </h4>
            {[
              { id: 1, title: 'Praticar base Ap Kubi 10 vezes', done: true, points: 10 },
              { id: 2, title: 'Amarrar a faixa sozinho', done: true, points: 15 },
              { id: 3, title: 'Fazer o alongamento da borboleta', done: false, points: 10 },
            ].map((m) => (
              <div
                key={m.id}
                className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl border-4 transition-all transform hover:scale-[1.01] ${m.done ? 'bg-green-100 border-green-400' : 'bg-white border-amber-200'}`}
              >
                {m.done ? (
                  <div className="bg-green-500 rounded-full p-1.5 shrink-0 shadow-sm">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                ) : (
                  <div className="bg-amber-100 rounded-full p-2 shrink-0 border-2 border-amber-300">
                    <Star className="w-7 h-7 text-amber-500 fill-amber-500" />
                  </div>
                )}
                <div className="flex-1">
                  <span
                    className={`font-black text-lg sm:text-xl block leading-tight ${m.done ? 'text-green-800 line-through opacity-70' : 'text-slate-800'}`}
                  >
                    {m.title}
                  </span>
                  <span
                    className={`text-sm font-bold mt-1 inline-block ${m.done ? 'text-green-600' : 'text-orange-500'}`}
                  >
                    +{m.points} pontos de energia
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
