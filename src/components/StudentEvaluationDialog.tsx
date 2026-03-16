import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { User, EvaluationArea } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from '@/hooks/use-toast'

export function StudentEvaluationDialog({
  user,
  onClose,
}: {
  user: User | null
  onClose: () => void
}) {
  const { completeEvaluation } = useAppStore()
  const [area, setArea] = useState<EvaluationArea>('Poomsae')
  const [obs, setObs] = useState('')

  if (!user) return null

  const handleSave = () => {
    completeEvaluation(user.id, area)
    toast({
      title: 'Avaliação Registrada',
      description: `O feedback para ${user.name} foi salvo.`,
    })
    onClose()
  }

  return (
    <Dialog open={!!user} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Avaliar Desempenho Contínuo</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div>
            <p className="text-sm font-semibold mb-2">Aluno: {user.name}</p>
            <Select value={area} onValueChange={(v) => setArea(v as EvaluationArea)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Poomsae">Poomsae</SelectItem>
                <SelectItem value="Chute">Chute</SelectItem>
                <SelectItem value="Defesa">Defesa</SelectItem>
                <SelectItem value="Sambô">Luta (Sambô)</SelectItem>
                <SelectItem value="Geral">Teoria / Geral</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">Observações da Mestra (Opcional)</p>
            <Textarea
              value={obs}
              onChange={(e) => setObs(e.target.value)}
              placeholder="Digite o feedback técnico..."
              className="resize-none"
            />
          </div>
          <div className="flex justify-end pt-2">
            <Button onClick={handleSave}>Salvar Avaliação</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
