import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'
import { Swords } from 'lucide-react'

export function BattleArena({ battleId, onClose }: { battleId: string; onClose: () => void }) {
  const { user, submitBattleScore } = useAppStore()

  const handleFinish = () => {
    if (!user) return
    const randomScore = Math.floor(Math.random() * 5) + 1
    submitBattleScore(battleId, user.id, randomScore)
    toast({
      title: 'Batalha Concluída',
      description: `Você fez ${randomScore} pontos. Aguarde o oponente!`,
    })
    onClose()
  }

  return (
    <Dialog open={true} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md text-center">
        <DialogHeader>
          <DialogTitle className="text-center text-xl flex items-center justify-center gap-2">
            <Swords className="w-6 h-6 text-orange-500" /> Batalha Teórica Simultânea
          </DialogTitle>
        </DialogHeader>
        <div className="py-8 space-y-6">
          <p className="text-slate-600 font-medium">
            Responda o máximo de perguntas corretamente em 60 segundos!
          </p>
          <div className="bg-orange-50 border border-orange-200 p-8 rounded-xl animate-pulse">
            <p className="font-bold text-orange-800 text-lg">Iniciando Desafio...</p>
          </div>
          <Button
            onClick={handleFinish}
            className="w-full bg-orange-500 hover:bg-orange-600 shadow-md"
          >
            Simular Conclusão Rápida
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
