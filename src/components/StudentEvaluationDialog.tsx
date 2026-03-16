import { User, EvaluationArea } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Award, CheckCircle2 } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

interface Props {
  user: User | null
  onClose: () => void
}

const EVALUATION_AREAS: { id: EvaluationArea; label: string; desc: string }[] = [
  { id: 'Poomsae', label: 'Formas (Poomsae)', desc: 'Domínio das formas fundamentais' },
  { id: 'Kicks', label: 'Chutes (Kicks)', desc: 'Técnica e precisão dos chutes' },
  { id: 'Self-defense', label: 'Defesa Pessoal', desc: 'Técnicas de imobilização e esquiva' },
  { id: 'Sambo', label: 'Luta (Sambo/Kyorugi)', desc: 'Combate e aplicação prática' },
  { id: 'General Knowledge', label: 'Conhecimento Geral', desc: 'História, filosofia e regras' },
]

export function StudentEvaluationDialog({ user, onClose }: Props) {
  const { users, completeEvaluation } = useAppStore()
  const activeStudent = users.find((u) => u.id === user?.id)

  if (!activeStudent) return null

  return (
    <Dialog open={!!user} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" />
            Validar Áreas: {activeStudent.name}
          </DialogTitle>
          <DialogDescription>
            Autorize a conclusão das áreas de conhecimento. Ao validar todas as 5, o aluno ganhará a
            Badge Especial.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 pt-2">
          {activeStudent.gamification ? (
            EVALUATION_AREAS.map((a) => {
              const isDone = !!activeStudent.gamification!.evaluations[a.id]
              return (
                <div
                  key={a.id}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    isDone ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex flex-col pr-2">
                    <span
                      className={`font-semibold text-sm ${
                        isDone ? 'text-green-800' : 'text-slate-700'
                      }`}
                    >
                      {a.label}
                    </span>
                    <span className="text-xs text-muted-foreground">{a.desc}</span>
                  </div>
                  <Button
                    size="sm"
                    variant={isDone ? 'ghost' : 'default'}
                    className={`shrink-0 ${
                      isDone
                        ? 'text-green-600 hover:bg-green-100 hover:text-green-700'
                        : 'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                    disabled={isDone}
                    onClick={() => {
                      completeEvaluation(activeStudent.id, a.id)
                      toast({
                        title: 'Área Concluída',
                        description: `${a.label} validada com sucesso!`,
                      })
                    }}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-1" /> Validada
                      </>
                    ) : (
                      'Validar'
                    )}
                  </Button>
                </div>
              )
            })
          ) : (
            <div className="text-center text-sm text-slate-500 py-4">
              Este aluno não possui perfil gamificado ativo.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
