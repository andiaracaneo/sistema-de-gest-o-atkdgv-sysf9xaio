import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface ShareBadgeDialogProps {
  isOpen: boolean
  onClose: () => void
  badgeName?: string
}

export function ShareBadgeDialog({ isOpen, onClose, badgeName }: ShareBadgeDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Compartilhar Conquista</DialogTitle>
          <DialogDescription>
            Você está prestes a compartilhar sua conquista <strong>{badgeName}</strong>.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end mt-4">
          <Button onClick={onClose}>Concluir</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
