import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react'
import { orderedBelts } from './DashboardUtils'

export function Ranking() {
  const { users, user } = useAppStore()

  const getScoreInfo = (u: any) => {
    const points = u.gamification?.points || 0
    const beltIndex = u.belt ? orderedBelts.indexOf(u.belt) : 0
    const progressScore = Math.max(0, beltIndex) * 50
    return {
      total: points + progressScore,
      points,
      progressScore,
    }
  }

  const ranked = users
    .filter((u) => u.role === 'student' && u.gamification)
    .sort((a, b) => getScoreInfo(b).total - getScoreInfo(a).total)
    .slice(0, 10)

  return (
    <Card className="border-amber-100/50 shadow-md relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-amber-400/10 rounded-bl-full -z-10" />
      <CardHeader className="border-b bg-amber-50/30 pb-4 relative z-10">
        <CardTitle className="flex items-center gap-2 text-xl text-slate-800">
          <Trophy className="w-6 h-6 text-amber-500" />
          Top 10 ATKDGV
        </CardTitle>
        <p className="text-sm text-slate-500 mt-1 max-w-sm">
          Ranking baseado na pontuação acumulada de quizzes somada ao progresso na graduação.
        </p>
      </CardHeader>
      <CardContent className="pt-4 px-2 sm:px-4 relative z-10">
        <div className="divide-y divide-slate-100">
          {ranked.map((u, i) => {
            const score = getScoreInfo(u)
            const isMe = u.id === user?.id
            return (
              <div
                key={u.id}
                className={`flex items-center gap-3 sm:gap-4 p-3 rounded-lg transition-colors ${isMe ? 'bg-amber-50 border border-amber-200 my-1 shadow-sm' : 'hover:bg-slate-50 border border-transparent'}`}
              >
                <div className="w-6 sm:w-10 flex justify-center text-center font-bold text-slate-400 shrink-0">
                  {i === 0 ? (
                    <Medal className="w-7 h-7 sm:w-9 sm:h-9 text-yellow-500 drop-shadow-sm" />
                  ) : i === 1 ? (
                    <Medal className="w-6 h-6 sm:w-8 sm:h-8 text-slate-400 drop-shadow-sm" />
                  ) : i === 2 ? (
                    <Medal className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600 drop-shadow-sm" />
                  ) : (
                    <span className="text-lg text-slate-400">{i + 1}º</span>
                  )}
                </div>
                <Avatar
                  className={`w-10 h-10 sm:w-12 sm:h-12 border-2 ${isMe ? 'border-amber-400' : 'border-slate-200'}`}
                >
                  <AvatarImage src={`https://img.usecurling.com/ppl/thumbnail?seed=${u.id}`} />
                  <AvatarFallback>{u.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p
                    className={`text-sm sm:text-base font-bold truncate ${isMe ? 'text-amber-700' : 'text-slate-800'}`}
                  >
                    {u.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">{u.belt}</p>
                </div>
                <div className="flex flex-col items-end shrink-0">
                  <div className="font-black text-amber-600 text-lg sm:text-xl leading-none">
                    {score.total} <span className="text-xs font-normal text-amber-600/70">pts</span>
                  </div>
                  <div className="flex gap-2 text-[10px] sm:text-[11px] text-slate-500 font-medium mt-1.5">
                    <span
                      className="flex items-center gap-0.5"
                      title="Pontos de Quizzes e Desafios"
                    >
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {score.points}
                    </span>
                    <span className="flex items-center gap-0.5" title="Pontos de Graduação">
                      <TrendingUp className="w-3 h-3 text-blue-500" /> {score.progressScore}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
          {ranked.length === 0 && (
            <div className="text-center text-sm text-slate-500 py-6">
              Nenhum aluno no ranking ainda.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
