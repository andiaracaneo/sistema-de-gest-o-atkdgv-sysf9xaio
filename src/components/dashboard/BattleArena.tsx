import { useState, useEffect } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Swords, CheckCircle2, XCircle, Trophy } from 'lucide-react'

interface BattleArenaProps {
  battleId: string
  onClose: () => void
}

const BATTLE_QUESTIONS = [
  {
    q: 'Qual o significado da faixa Branca?',
    options: ['Pureza e Inocência', 'Perigo', 'Crescimento', 'Sangue'],
    a: 0,
  },
  { q: "O que é 'Kyorugi'?", options: ['Formas', 'Quebramento', 'Luta/Combate', 'Saudação'], a: 2 },
  { q: 'Quantos princípios tem o Taekwondo?', options: ['3', '4', '5', '7'], a: 2 },
  {
    q: "O que é 'Dobok'?",
    options: ['Local de treino', 'Uniforme', 'Professor', 'Chute frontal'],
    a: 1,
  },
  {
    q: 'Qual a base de pernas cruzadas?',
    options: ['Ap Seogi', 'Dwit Kubi', 'Moa Seogi', 'Koa Seogi'],
    a: 3,
  },
]

export function BattleArena({ battleId, onClose }: BattleArenaProps) {
  const { user, users, battles, submitBattleScore } = useAppStore()
  const battle = battles.find((b) => b.id === battleId)

  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)
  const [waiting, setWaiting] = useState(false)

  // Wait for opponent effect
  useEffect(() => {
    if (!battle || !user) return
    const myScore = battle.challengerId === user.id ? battle.challengerScore : battle.opponentScore
    const opponentScore =
      battle.challengerId === user.id ? battle.opponentScore : battle.challengerScore

    if (myScore !== undefined && opponentScore === undefined) {
      setWaiting(true)
    } else if (myScore !== undefined && opponentScore !== undefined) {
      setWaiting(false)
      setIsFinished(true)
    }
  }, [battle, user])

  if (!user || !battle) return null

  const isChallenger = battle.challengerId === user.id
  const opponentId = isChallenger ? battle.opponentId : battle.challengerId
  const opponent = users.find((u) => u.id === opponentId)

  const handleAnswer = (selectedIndex: number) => {
    const isCorrect = selectedIndex === BATTLE_QUESTIONS[currentQ].a
    const newScore = isCorrect ? score + 1 : score

    if (isCorrect) setScore(newScore)

    if (currentQ < BATTLE_QUESTIONS.length - 1) {
      setCurrentQ((p) => p + 1)
    } else {
      submitBattleScore(battle.id, user.id, newScore)
      setIsFinished(true)
    }
  }

  const progress = (currentQ / BATTLE_QUESTIONS.length) * 100

  // Determine Result Display
  let resultComponent = null
  if (isFinished && !waiting) {
    const isWin = battle.winnerId === user.id
    const isDraw = battle.winnerId === 'draw'

    resultComponent = (
      <div className="flex flex-col items-center justify-center text-center py-8 space-y-6 animate-in zoom-in duration-500">
        <div className="relative">
          {isWin ? (
            <div className="bg-green-100 p-6 rounded-full">
              <Trophy className="w-20 h-20 text-green-600" />
            </div>
          ) : isDraw ? (
            <div className="bg-blue-100 p-6 rounded-full">
              <Swords className="w-20 h-20 text-blue-600" />
            </div>
          ) : (
            <div className="bg-red-100 p-6 rounded-full">
              <XCircle className="w-20 h-20 text-red-600" />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h2
            className={`text-4xl font-black ${isWin ? 'text-green-600' : isDraw ? 'text-blue-600' : 'text-red-600'}`}
          >
            {isWin ? 'VITÓRIA!' : isDraw ? 'EMPATE' : 'DERROTA'}
          </h2>
          <p className="text-xl text-slate-600 font-medium">
            Seu Placar: {isChallenger ? battle.challengerScore : battle.opponentScore} /{' '}
            {BATTLE_QUESTIONS.length}
          </p>
          <p className="text-sm text-slate-500">
            Placar do Oponente: {isChallenger ? battle.opponentScore : battle.challengerScore} /{' '}
            {BATTLE_QUESTIONS.length}
          </p>
        </div>

        <div className="pt-4 border-t w-full">
          <p className="text-lg font-bold text-primary mb-4">
            {isWin ? '+50 Pontos Adquiridos' : isDraw ? '+20 Pontos Adquiridos' : '+0 Pontos'}
          </p>
          <Button size="lg" className="w-full" onClick={onClose}>
            Concluir e Voltar
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[500px] bg-slate-50 min-h-[600px] flex flex-col p-0 overflow-hidden hide-close-button">
        {/* Brand Header */}
        <div className="bg-primary p-3 flex justify-center items-center shadow-md z-20">
          <img
            src="https://img.usecurling.com/i?q=taekwondo&color=white"
            alt="ATKDGV"
            className="h-8 w-8 object-contain mr-2"
            crossOrigin="anonymous"
          />
          <span className="font-bold text-white tracking-widest">ATKDGV KNOWLEDGE BATTLE</span>
        </div>

        {/* Versus Bar */}
        <div className="bg-white border-b border-slate-200 p-4 flex justify-between items-center relative z-10">
          <div className="flex flex-col items-center w-1/3">
            <Avatar className="w-14 h-14 border-4 border-blue-500 shadow-sm">
              <AvatarImage src={`https://img.usecurling.com/ppl/thumbnail?seed=${user.id}`} />
              <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <span className="text-xs font-bold mt-2 truncate w-full text-center">{user.name}</span>
          </div>

          <div className="flex flex-col items-center z-10 bg-slate-50 rounded-full p-2 border border-slate-200">
            <Swords className="w-6 h-6 text-slate-400" />
            <span className="text-[10px] font-bold text-slate-500 mt-1">VS</span>
          </div>

          <div className="flex flex-col items-center w-1/3">
            <Avatar className="w-14 h-14 border-4 border-red-500 shadow-sm">
              <AvatarImage src={`https://img.usecurling.com/ppl/thumbnail?seed=${opponent?.id}`} />
              <AvatarFallback>{opponent?.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <span className="text-xs font-bold mt-2 truncate w-full text-center">
              {opponent?.name || 'Oponente'}
            </span>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto flex flex-col justify-center">
          {waiting && !isFinished && (
            <div className="text-center py-10 space-y-4 animate-pulse">
              <div className="inline-block p-4 bg-slate-200 rounded-full">
                <Swords className="w-12 h-12 text-slate-500 animate-spin" />
              </div>
              <h3 className="text-xl font-bold text-slate-700">Aguardando Oponente...</h3>
              <p className="text-slate-500 text-sm">
                O sistema está processando a jogada do seu adversário.
              </p>
            </div>
          )}

          {isFinished && !waiting && resultComponent}

          {!isFinished && !waiting && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-500">
                  <span>
                    Questão {currentQ + 1} de {BATTLE_QUESTIONS.length}
                  </span>
                  <span className="text-primary text-sm font-bold">Placar: {score}</span>
                </div>
                <Progress value={progress} className="h-2 bg-slate-200" />
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[120px] flex items-center justify-center text-center">
                <h3 className="text-lg font-semibold text-slate-800 leading-snug">
                  {BATTLE_QUESTIONS[currentQ].q}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {BATTLE_QUESTIONS[currentQ].options.map((opt, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    className="h-auto py-4 justify-start text-left whitespace-normal hover:border-primary hover:bg-primary/5 transition-all text-sm font-medium"
                    onClick={() => handleAnswer(i)}
                  >
                    <span className="bg-slate-100 text-slate-500 w-6 h-6 flex items-center justify-center rounded text-xs mr-3 font-bold">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
