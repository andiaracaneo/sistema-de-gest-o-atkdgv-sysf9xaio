import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Star, Shield, Award, Share2 } from 'lucide-react'
import { ShareBadgeDialog } from './ShareBadgeDialog'

export function GamificationOverview() {
  const { user } = useAppStore()
  const [shareOpen, setShareOpen] = useState(false)
  const [selectedBadge, setSelectedBadge] = useState<string | undefined>(undefined)

  if (!user || !user.gamification) return null
  const { points, level, badges } = user.gamification

  const nextLevelPoints = level * 300
  const progress = (points / nextLevelPoints) * 100

  const handleShare = (badge?: string) => {
    setSelectedBadge(badge)
    setShareOpen(true)
  }

  return (
    <>
      <Card className="bg-slate-900 text-white border-slate-800 shadow-lg overflow-hidden relative group">
        <div className="absolute -right-6 -top-6 opacity-10 rotate-12 transition-transform duration-700 group-hover:rotate-45">
          <Shield className="w-40 h-40" />
        </div>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center z-10 relative">
            <CardTitle className="text-slate-400 font-medium text-xs tracking-widest uppercase">
              Visão Geral - Portal Gamificado
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-slate-300 hover:text-white hover:bg-slate-800 gap-1.5"
              onClick={() => handleShare()}
            >
              <Share2 className="w-3.5 h-3.5" />
              Compartilhar Perfil
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 relative z-10">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-5xl md:text-6xl font-black text-amber-400 drop-shadow-sm">
                {points}
              </span>
              <span className="text-slate-400 ml-2 font-medium">pts</span>
            </div>
            <div className="text-right">
              <span className="block text-2xl font-bold text-white">Nível {level}</span>
              <span className="text-xs text-slate-400 block mt-1">
                Próxima Recompensa: Cinto Novo
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium text-slate-400">
              <span>Progresso para Nível {level + 1}</span>
              <span>
                {points} / {nextLevelPoints}
              </span>
            </div>
            <Progress
              value={progress}
              className="h-3 bg-slate-800 [&>div]:bg-amber-400 shadow-inner"
            />
          </div>

          <div className="pt-5 border-t border-slate-800">
            <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" /> Conquistas Recentes
            </h4>
            <div className="flex flex-wrap gap-2">
              {badges.length === 0 ? (
                <span className="text-xs text-slate-500">
                  Nenhuma conquista ainda. Pratique para ganhar!
                </span>
              ) : (
                badges.map((b) => (
                  <div key={b} className="group/badge relative">
                    <Badge
                      variant="secondary"
                      className="bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 flex gap-1.5 py-1.5 px-3 cursor-pointer"
                      onClick={() => handleShare(b)}
                    >
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {b}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <ShareBadgeDialog
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        badgeName={selectedBadge}
      />
    </>
  )
}
