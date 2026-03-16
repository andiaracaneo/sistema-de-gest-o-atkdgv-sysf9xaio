import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Activity, Zap, Shield, Swords, BookOpen, Crown, Lock, Medal } from 'lucide-react'
import { EvaluationArea } from '@/types'

const CORE_AREAS: {
  id: EvaluationArea
  label: string
  desc: string
  icon: any
  color: string
  bg: string
}[] = [
  {
    id: 'Poomsae',
    label: 'Poomsae',
    desc: 'Domínio das formas fundamentais.',
    icon: Activity,
    color: 'text-blue-500',
    bg: 'bg-blue-100 border-blue-300',
  },
  {
    id: 'Kicks',
    label: 'Chutes',
    desc: 'Técnica e precisão dos chutes.',
    icon: Zap,
    color: 'text-red-500',
    bg: 'bg-red-100 border-red-300',
  },
  {
    id: 'Self-defense',
    label: 'Defesa Pessoal',
    desc: 'Técnicas de imobilização e esquiva.',
    icon: Shield,
    color: 'text-emerald-500',
    bg: 'bg-emerald-100 border-emerald-300',
  },
  {
    id: 'Sambo',
    label: 'Luta',
    desc: 'Combate e aplicação prática.',
    icon: Swords,
    color: 'text-orange-500',
    bg: 'bg-orange-100 border-orange-300',
  },
  {
    id: 'General Knowledge',
    label: 'Teoria',
    desc: 'História, filosofia e regras.',
    icon: BookOpen,
    color: 'text-purple-500',
    bg: 'bg-purple-100 border-purple-300',
  },
]

export function AchievementsGallery() {
  const { user } = useAppStore()

  if (!user || !user.gamification) return null
  const evaluations = user.gamification.evaluations || {}

  const allCompleted = CORE_AREAS.every((a) => !!evaluations[a.id])

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-slate-50 border-b border-slate-100">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Medal className="w-5 h-5 text-amber-500" />
          Galeria de Conquistas
        </CardTitle>
        <CardDescription>
          Acompanhe seu progresso nas 5 áreas de avaliação. Complete todas para desbloquear a Badge
          Especial.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-x-2 gap-y-6 sm:gap-6">
          {CORE_AREAS.map((area) => {
            const completionDate = evaluations[area.id]
            const isUnlocked = !!completionDate
            const Icon = area.icon

            return (
              <Tooltip key={area.id}>
                <TooltipTrigger asChild>
                  <div
                    className={`flex flex-col items-center gap-2.5 transition-all cursor-default ${
                      !isUnlocked ? 'grayscale opacity-60' : 'hover:-translate-y-1'
                    }`}
                  >
                    <div
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center border-4 shadow-sm transition-colors duration-500 ${
                        isUnlocked ? area.bg : 'bg-slate-100 border-slate-200'
                      }`}
                    >
                      <Icon
                        className={`w-7 h-7 sm:w-8 sm:h-8 ${isUnlocked ? area.color : 'text-slate-400'}`}
                      />
                      {!isUnlocked && (
                        <div className="absolute -bottom-1 -right-1 bg-slate-600 rounded-full p-1 border-2 border-white shadow-sm">
                          <Lock className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="text-center px-1">
                      <p
                        className={`text-xs sm:text-sm font-bold leading-tight ${
                          isUnlocked ? 'text-slate-800' : 'text-slate-500'
                        }`}
                      >
                        {area.label}
                      </p>
                      {isUnlocked && (
                        <p className="text-[10px] text-muted-foreground mt-0.5 font-medium">
                          {new Date(completionDate as string).toLocaleDateString('pt-BR')}
                        </p>
                      )}
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent className="text-center max-w-[180px]">
                  <p className="font-semibold">{area.label}</p>
                  <p className="text-sm text-slate-200 mb-1">{area.desc}</p>
                  {isUnlocked ? (
                    <p className="text-xs text-green-400 font-medium">
                      Concluída em {new Date(completionDate as string).toLocaleDateString('pt-BR')}
                    </p>
                  ) : (
                    <p className="text-xs text-amber-400 font-medium">Aguardando Professor</p>
                  )}
                </TooltipContent>
              </Tooltip>
            )
          })}

          {/* Special Badge */}
          <Tooltip>
            <TooltipTrigger asChild>
              <div
                className={`flex flex-col items-center gap-2.5 transition-all cursor-default ${
                  !allCompleted ? 'grayscale opacity-50' : 'hover:-translate-y-1'
                }`}
              >
                <div
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl flex items-center justify-center border-4 shadow-md transition-colors duration-700 ${
                    allCompleted
                      ? 'bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-500 border-yellow-200 animate-in zoom-in'
                      : 'bg-slate-100 border-slate-200'
                  }`}
                >
                  <Crown
                    className={`w-8 h-8 sm:w-10 sm:h-10 ${
                      allCompleted ? 'text-white drop-shadow-md fill-white/20' : 'text-slate-400'
                    }`}
                  />
                  {!allCompleted && (
                    <div className="absolute -bottom-1.5 -right-1.5 bg-slate-700 rounded-full p-1 border-2 border-white shadow-sm">
                      <Lock className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                <div className="text-center px-1">
                  <p
                    className={`text-xs sm:text-sm font-extrabold leading-tight ${
                      allCompleted ? 'text-amber-600' : 'text-slate-500'
                    }`}
                  >
                    Badge Especial
                  </p>
                  {allCompleted && (
                    <p className="text-[10px] text-amber-600/80 font-bold mt-0.5 uppercase tracking-wider">
                      Desbloqueada!
                    </p>
                  )}
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent className="text-center max-w-[200px]">
              <p className="font-semibold text-amber-400 flex items-center justify-center gap-1">
                <Crown className="w-4 h-4" /> Badge Especial
              </p>
              <p className="text-sm text-slate-200 mb-1">
                Mestre das 5 áreas fundamentais do Taekwondo.
              </p>
              {allCompleted ? (
                <p className="text-xs text-green-400 font-bold mt-1 tracking-wide">
                  ⭐ CONQUISTA DESBLOQUEADA ⭐
                </p>
              ) : (
                <p className="text-xs text-amber-400 font-medium mt-1">
                  Complete todas as 5 áreas para desbloquear.
                </p>
              )}
            </TooltipContent>
          </Tooltip>
        </div>
      </CardContent>
    </Card>
  )
}
