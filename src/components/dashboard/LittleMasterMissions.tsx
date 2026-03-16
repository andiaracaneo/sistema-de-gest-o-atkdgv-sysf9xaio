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
    q: 'O que fazemos ao entrar na sala de treino (Dojang)?',
    options: ['Corremos muito', 'Cumprimentamos (Saudação)', 'Dormimos no tatame'],
    a: 1,
  },
  {
    q: 'Como devemos tratar o professor e os colegas?',
    options: ['Com raiva', 'Com muito respeito e carinho', 'Não importam'],
    a: 1,
  },
  {
    q: 'O Taekwondo é uma arte marcial muito legal conhecida por ter...',
    options: ['Chutes muito altos e rápidos', 'Pulos na piscina', 'Gritos no escuro'],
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
    }, 2500)
  }

  const energyLevel = Math.min(
    3,
    Math.max(1, Math.floor((user?.gamification?.points || 0) / 100) + 1),
  )

  return (
    <Card className="border-4 border-amber-300 rounded-[2rem] overflow-hidden shadow-xl bg-gradient-to-b from-amber-50 to-orange-50/50">
      <CardHeader className="bg-amber-400 pb-8 pt-10 text-center relative overflow-hidden border-b-4 border-amber-500">
        <div className="absolute top-0 right-0 opacity-15 -mr-8 -mt-8">
          <Shield className="w-40 h-40 text-amber-900" />
        </div>
        <CardTitle className="text-4xl sm:text-5xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] tracking-wider uppercase relative z-10 font-sans">
          🌟 Pequeno Mestre 🌟
        </CardTitle>
        <p className="text-amber-900 font-bold text-lg sm:text-xl mt-3 relative z-10 bg-white/40 inline-block px-4 py-1.5 rounded-full mx-auto shadow-sm">
          Complete missões para ganhar super energia!
        </p>
      </CardHeader>

      <CardContent className="pt-10 space-y-8 px-4 sm:px-8 pb-10">
        <div className="flex flex-col items-center bg-white p-6 rounded-[2rem] border-4 border-amber-200 shadow-lg relative -mt-16 z-20">
          <span className="font-black text-amber-700 mb-4 uppercase text-sm tracking-widest bg-amber-100 px-5 py-2 rounded-full border border-amber-200">
            Seu Nível de Energia
          </span>
          <div className="flex gap-4 sm:gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative">
                <Star className="w-16 h-16 sm:w-20 sm:h-20 text-slate-200 fill-slate-100" />
                <Star
                  className={`w-16 h-16 sm:w-20 sm:h-20 text-yellow-400 fill-yellow-400 absolute top-0 left-0 drop-shadow-md ${i <= energyLevel ? 'animate-bounce' : 'opacity-0'}`}
                  style={{
                    animationDelay: `${i * 300}ms`,
                    filter: 'drop-shadow(0 0 10px rgba(250, 204, 21, 0.8))',
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {!alreadyAnswered ? (
            <div className="bg-white p-6 sm:p-8 rounded-[2rem] border-4 border-purple-200 shadow-md animate-in zoom-in duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Brain className="w-24 h-24 text-purple-900" />
              </div>
              <h4 className="font-black text-purple-800 text-2xl sm:text-3xl mb-4 flex items-center gap-3 relative z-10">
                <Brain className="w-8 h-8 text-purple-500 fill-purple-500" />
                Desafio Divertido do Dia!
              </h4>
              <p className="text-xl sm:text-2xl font-bold text-slate-800 mb-6 leading-snug relative z-10">
                {question.q}
              </p>
              <div className="space-y-4 relative z-10">
                {question.options.map((opt, i) => {
                  let btnClass =
                    'bg-slate-50 hover:bg-slate-100 border-4 border-slate-200 text-slate-700 shadow-sm hover:shadow-md'
                  if (feedback) {
                    if (i === question.a)
                      btnClass = 'bg-green-100 border-green-500 text-green-800 scale-[1.02]'
                    else if (i === selected)
                      btnClass = 'bg-red-100 border-red-500 text-red-800 opacity-80'
                    else btnClass = 'opacity-40 grayscale'
                  }

                  return (
                    <Button
                      key={i}
                      variant="outline"
                      className={`w-full justify-start h-auto py-4 sm:py-5 px-6 text-left whitespace-normal rounded-2xl text-lg sm:text-xl font-bold transition-all ${btnClass}`}
                      onClick={() => handleAnswer(i)}
                      disabled={!!feedback}
                    >
                      <span className="flex-1">{opt}</span>
                      {feedback && i === question.a && (
                        <CheckCircle className="shrink-0 w-8 h-8 text-green-600 animate-in zoom-in" />
                      )}
                      {feedback && selected === i && i !== question.a && (
                        <XCircle className="shrink-0 w-8 h-8 text-red-600 animate-in zoom-in" />
                      )}
                    </Button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-green-100 to-emerald-50 p-8 rounded-[2rem] border-4 border-green-400 shadow-lg text-center animate-in zoom-in duration-500">
              <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-4 drop-shadow-sm" />
              <h4 className="font-black text-green-800 text-3xl sm:text-4xl mb-3">
                Mito! Você é demais!
              </h4>
              <p className="text-green-700 font-bold text-lg sm:text-xl max-w-sm mx-auto leading-relaxed">
                Você já respondeu o Desafio do Dia hoje. Volte amanhã para ganhar mais energia
                mágica!
              </p>
            </div>
          )}

          <div className="space-y-4">
            <h4 className="font-black text-amber-900 text-2xl flex items-center gap-2 px-2">
              <Zap className="w-8 h-8 text-orange-500 fill-orange-500" />
              Super Missões Físicas:
            </h4>
            {[
              { id: 1, title: 'Praticar base Ap Kubi 10 vezes', done: true, points: 10 },
              { id: 2, title: 'Amarrar a faixa sozinho (sem ajuda!)', done: true, points: 15 },
              { id: 3, title: 'Fazer o alongamento da borboleta mágico', done: false, points: 10 },
            ].map((m) => (
              <div
                key={m.id}
                className={`flex items-center gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl border-4 transition-all transform hover:-translate-y-1 ${m.done ? 'bg-green-100/50 border-green-400 shadow-inner' : 'bg-white border-amber-300 shadow-md'}`}
              >
                {m.done ? (
                  <div className="bg-green-500 rounded-full p-2 shrink-0 shadow-sm">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                ) : (
                  <div className="bg-amber-100 rounded-full p-2.5 shrink-0 border-2 border-amber-400">
                    <Star className="w-8 h-8 text-amber-500 fill-amber-500" />
                  </div>
                )}
                <div className="flex-1">
                  <span
                    className={`font-black text-xl sm:text-2xl block leading-tight ${m.done ? 'text-green-800 line-through opacity-70' : 'text-slate-800'}`}
                  >
                    {m.title}
                  </span>
                  <span
                    className={`text-base font-bold mt-1.5 inline-block ${m.done ? 'text-green-600' : 'text-orange-600 bg-orange-100 px-3 py-0.5 rounded-md'}`}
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
