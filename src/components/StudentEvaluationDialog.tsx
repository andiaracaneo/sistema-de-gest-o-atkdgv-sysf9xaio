import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { User } from '@/types'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/useAppStore'
import { useNavigate } from 'react-router-dom'
import { Swords, PlayCircle } from 'lucide-react'

export function StudentEvaluationDialog({
  user,
  onClose,
}: {
  user: User | null
  onClose: () => void
}) {
  const navigate = useNavigate()
  const { startArenaEvaluation, user: currentUser } = useAppStore()

  if (!user || !currentUser) return null

  const handleStartArena = () => {
    const examId = startArenaEvaluation(user.id, user.belt || 'Branca', 'Amarela', currentUser.name)
    onClose()
    navigate(`/exames/arena/${examId}`)
  }

  return (
    <Dialog open={!!user} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">Avaliar {user.name}</DialogTitle>
          <DialogDescription>
            Inicie um novo ciclo de avaliação prática na Arena para este aluno.
          </DialogDescription>
        </DialogHeader>
        <div className="py-6 flex flex-col items-center justify-center text-center space-y-4">
          <div className="bg-amber-100 p-4 rounded-full">
            <Swords className="w-8 h-8 text-amber-600" />
          </div>
          <p className="text-slate-600 text-sm max-w-xs">
            Ao iniciar a avaliação, o aluno será inserido na fila da Arena Técnica e aguardará sua
            nota nos 5 critérios fundamentais.
          </p>
          <div className="flex gap-3 mt-4 w-full justify-center">
            <Button onClick={onClose} variant="outline" className="w-32">
              Cancelar
            </Button>
            <Button onClick={handleStartArena} className="w-48 bg-indigo-600 hover:bg-indigo-700">
              <PlayCircle className="w-4 h-4 mr-2" /> Iniciar Arena
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
