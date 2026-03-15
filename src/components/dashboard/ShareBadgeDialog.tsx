import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Download, Share2, MessageCircle } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'

interface ShareBadgeDialogProps {
  isOpen: boolean
  onClose: () => void
  badgeName?: string
}

export function ShareBadgeDialog({ isOpen, onClose, badgeName }: ShareBadgeDialogProps) {
  const { user } = useAppStore()

  if (!user || !user.gamification) return null

  const handleWhatsappShare = () => {
    const badgeText = badgeName ? `a insígnia [${badgeName}]` : 'meu novo nível'
    const text = `Confira minha nova conquista: ganhei ${badgeText} no Portal ATKDGV! Estou atualmente no Nível ${user.gamification?.level}. 🥋 Venha treinar com a gente!`
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank')
  }

  const handleDownload = () => {
    // In a real app, we would use html2canvas or similar to capture the DOM element.
    // For this mock, we simply show a success toast.
    toast({
      title: 'Imagem salva!',
      description: 'O card foi salvo na sua galeria. Agora você pode postar no Instagram!',
    })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md bg-slate-50 overflow-hidden">
        <DialogHeader className="mb-2">
          <DialogTitle className="text-center text-xl font-bold flex items-center justify-center gap-2">
            <Share2 className="w-5 h-5 text-primary" />
            Compartilhar Conquista
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-6 py-4">
          {/* Instagram Story Card Mock */}
          <div
            id="instagram-card-preview"
            className="w-[280px] h-[498px] rounded-xl shadow-2xl relative overflow-hidden flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-900 via-slate-900 to-indigo-950 border border-slate-800"
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-40 h-40">
                <path
                  fill="#FFFFFF"
                  d="M45.7,-76.1C58.9,-69.3,69.2,-55.4,78.2,-41.2C87.2,-27,94.9,-12.5,93.5,1.2C92,14.8,81.4,27.5,71.5,39.6C61.6,51.7,52.4,63.1,40.5,70.5C28.6,77.9,14.3,81.3,0.3,80.8C-13.7,80.3,-27.4,75.9,-40.4,69.2C-53.4,62.5,-65.7,53.5,-74.6,41.9C-83.5,30.3,-89.1,16.1,-89.2,1.9C-89.3,-12.3,-84,-26.6,-75.4,-38.6C-66.8,-50.6,-54.9,-60.3,-41.8,-67.2C-28.7,-74.1,-14.3,-78.2,1.3,-80.5C16.9,-82.8,33.9,-83.6,45.7,-76.1Z"
                  transform="translate(100 100)"
                />
              </svg>
            </div>

            {/* Logo */}
            <div className="z-10 flex flex-col items-center mb-auto mt-4">
              <img
                src="https://img.usecurling.com/i?q=taekwondo&color=white"
                alt="ATKDGV"
                className="w-16 h-16 drop-shadow-md mb-2"
                crossOrigin="anonymous"
              />
              <span className="text-white font-bold tracking-widest text-sm opacity-90">
                ATKDGV
              </span>
            </div>

            {/* Content */}
            <div className="z-10 text-center w-full bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg mt-8 mb-auto">
              <p className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-2">
                Conquista Desbloqueada
              </p>
              <h3 className="text-3xl font-black text-amber-400 drop-shadow-sm mb-4 leading-tight">
                {badgeName || 'Nível Alcançado!'}
              </h3>

              <div className="bg-white/20 rounded-full py-2 px-6 inline-block mb-2">
                <span className="text-white font-bold text-lg">
                  Nível {user.gamification.level}
                </span>
              </div>
            </div>

            {/* User footer */}
            <div className="z-10 mt-auto flex items-center gap-3 w-full bg-black/30 p-3 rounded-lg backdrop-blur-sm border border-white/10">
              <img
                src={`https://img.usecurling.com/ppl/thumbnail?seed=${user.id}`}
                alt="Avatar"
                className="w-10 h-10 rounded-full border-2 border-amber-400"
                crossOrigin="anonymous"
              />
              <div className="flex flex-col text-left">
                <span className="text-white font-bold text-sm leading-none">{user.name}</span>
                <span className="text-white/60 text-xs mt-1">{user.belt}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 w-full max-w-[280px]">
            <Button
              className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white gap-2 h-12"
              onClick={handleWhatsappShare}
            >
              <MessageCircle className="w-5 h-5" />
              Enviar no WhatsApp
            </Button>
            <Button
              variant="outline"
              className="w-full gap-2 border-slate-300 text-slate-700 h-12 hover:bg-slate-100"
              onClick={handleDownload}
            >
              <Download className="w-5 h-5" />
              Baixar para Instagram
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
