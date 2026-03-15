import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Swords, Zap, Check } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BattleArena } from './BattleArena'

export function KnowledgeBattles() {
  const { user, users, battles, createBattle, acceptBattle } = useAppStore()
  const [activeBattleId, setActiveBattleId] = useState<string | null>(null)

  if (!user || !user.gamification) return null

  // Find opponents within +/- 2 levels
  const availableOpponents = users.filter(
    (u) =>
      u.id !== user.id &&
      u.role === 'student' &&
      u.gamification &&
      Math.abs(u.gamification.level - user.gamification!.level) <= 2,
  )

  const myPendingBattles = battles.filter(
    (b) => (b.challengerId === user.id || b.opponentId === user.id) && b.status === 'pending',
  )

  const handleChallenge = (opponentId: string) => {
    createBattle(user.id, opponentId)
  }

  const handleAccept = (battleId: string) => {
    acceptBattle(battleId)
    setActiveBattleId(battleId)
  }

  return (
    <>
      <Card className="border-indigo-100 shadow-sm relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 opacity-5">
          <Swords className="w-48 h-48" />
        </div>
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-indigo-100 pb-4">
          <CardTitle className="flex items-center gap-2 text-indigo-900 text-xl">
            <Swords className="w-6 h-6 text-indigo-600" />
            Arena de Batalhas
          </CardTitle>
          <CardDescription className="text-indigo-700/80">
            Desafie outros alunos do mesmo nível, teste seus conhecimentos e suba no ranking!
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <Tabs defaultValue="available" className="w-full relative z-10">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="available" className="rounded-sm">
                Oponentes Disponíveis
              </TabsTrigger>
              <TabsTrigger value="pending" className="rounded-sm relative">
                Batalhas Pendentes
                {myPendingBattles.length > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center p-0 text-[10px]"
                  >
                    {myPendingBattles.length}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="available" className="space-y-4 mt-0">
              {availableOpponents.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  Nenhum oponente próximo ao seu nível encontrado no momento.
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {availableOpponents.map((opp) => {
                    const hasPending = battles.some(
                      (b) =>
                        b.status === 'pending' &&
                        ((b.challengerId === user.id && b.opponentId === opp.id) ||
                          (b.challengerId === opp.id && b.opponentId === user.id)),
                    )

                    return (
                      <div
                        key={opp.id}
                        className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white hover:border-indigo-200 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10 border border-slate-200">
                            <AvatarImage
                              src={`https://img.usecurling.com/ppl/thumbnail?seed=${opp.id}`}
                            />
                            <AvatarFallback>{opp.name.substring(0, 2)}</AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold text-slate-800 leading-tight">
                              {opp.name}
                            </span>
                            <span className="text-xs text-muted-foreground mt-0.5">
                              Nível {opp.gamification?.level} • {opp.belt}
                            </span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant={hasPending ? 'secondary' : 'default'}
                          disabled={hasPending}
                          className={!hasPending ? 'bg-indigo-600 hover:bg-indigo-700' : ''}
                          onClick={() => handleChallenge(opp.id)}
                        >
                          {hasPending ? (
                            'Pendente'
                          ) : (
                            <>
                              <Zap className="w-3.5 h-3.5 mr-1.5" /> Desafiar
                            </>
                          )}
                        </Button>
                      </div>
                    )
                  })}
                </div>
              )}
            </TabsContent>

            <TabsContent value="pending" className="space-y-4 mt-0">
              {myPendingBattles.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  Você não tem nenhuma batalha pendente.
                </div>
              ) : (
                <div className="grid gap-3">
                  {myPendingBattles.map((b) => {
                    const isChallenger = b.challengerId === user.id
                    const opponentId = isChallenger ? b.opponentId : b.challengerId
                    const opp = users.find((u) => u.id === opponentId)

                    return (
                      <div
                        key={b.id}
                        className="flex items-center justify-between p-4 rounded-lg border border-orange-200 bg-orange-50/50"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12 border-2 border-orange-200">
                            <AvatarImage
                              src={`https://img.usecurling.com/ppl/thumbnail?seed=${opp?.id}`}
                            />
                            <AvatarFallback>{opp?.name.substring(0, 2)}</AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold text-slate-800">
                              {isChallenger ? 'Aguardando oponente...' : `Desafio de ${opp?.name}`}
                            </span>
                            <span className="text-xs text-orange-600 font-medium flex items-center gap-1 mt-1">
                              <Swords className="w-3 h-3" /> Batalha Teórica
                            </span>
                          </div>
                        </div>

                        {isChallenger ? (
                          <Badge variant="outline" className="text-slate-500 border-slate-300">
                            Pendente
                          </Badge>
                        ) : (
                          <Button
                            className="bg-orange-500 hover:bg-orange-600 text-white gap-2 shadow-sm"
                            onClick={() => handleAccept(b.id)}
                          >
                            <Check className="w-4 h-4" /> Aceitar Duelo
                          </Button>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {activeBattleId && (
        <BattleArena battleId={activeBattleId} onClose={() => setActiveBattleId(null)} />
      )}
    </>
  )
}
