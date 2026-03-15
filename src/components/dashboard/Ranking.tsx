import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Trophy, Medal } from 'lucide-react'

export function Ranking() {
  const { users, user } = useAppStore()

  const ranked = users
    .filter((u) => u.role === 'student' && u.gamification)
    .sort((a, b) => (b.gamification?.points || 0) - (a.gamification?.points || 0))
    .slice(0, 10)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          Ranking Global
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {ranked.map((u, i) => (
            <div
              key={u.id}
              className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${u.id === user?.id ? 'bg-primary/10 border border-primary/20' : 'hover:bg-slate-50 border border-transparent'}`}
            >
              <div className="w-6 flex justify-center text-center font-bold text-slate-400">
                {i === 0 ? (
                  <Medal className="w-5 h-5 text-yellow-500" />
                ) : i === 1 ? (
                  <Medal className="w-5 h-5 text-slate-300" />
                ) : i === 2 ? (
                  <Medal className="w-5 h-5 text-amber-600" />
                ) : (
                  `${i + 1}º`
                )}
              </div>
              <Avatar className="w-10 h-10 border border-slate-200">
                <AvatarImage src={`https://img.usecurling.com/ppl/thumbnail?seed=${u.id}`} />
                <AvatarFallback>{u.name.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-slate-800 truncate">{u.name}</p>
                <p className="text-xs text-muted-foreground">{u.belt}</p>
              </div>
              <div className="font-bold text-primary shrink-0">
                {u.gamification?.points || 0}{' '}
                <span className="text-xs font-normal text-slate-500">pts</span>
              </div>
            </div>
          ))}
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
