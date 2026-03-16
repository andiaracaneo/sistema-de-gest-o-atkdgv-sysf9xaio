import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/useAppStore'

interface BattleArenaProps {
  battleId: string
  onClose: () => void
}

export function BattleArena({ battleId, onClose }: BattleArenaProps) {
  const { submitBattleScore, user } = useAppStore()

  if (!user) return null

  const handleScore = () => {
    submitBattleScore(battleId, user.id, 5)
    onClose()
  }

  return (
    <Dialog open={true} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Batalha de Conhecimento</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <p className="text-sm text-slate-600">
            Responda às perguntas corretamente e vença a batalha! (Modo Simulação)
          </p>
          <Button onClick={handleScore}>Concluir Batalha (Vitória Simulada)</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
