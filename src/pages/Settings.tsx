import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { toast } from '@/hooks/use-toast'
import { Bell, Camera } from 'lucide-react'

export default function Settings() {
  const { user, updateUser } = useAppStore()

  const [avatar, setAvatar] = useState(user?.avatar || '')
  const [progressUpdates, setProgressUpdates] = useState(
    user?.notificationPreferences?.progressUpdates ?? true,
  )
  const [evaluationStatus, setEvaluationStatus] = useState(
    user?.notificationPreferences?.evaluationStatus ?? true,
  )

  if (!user) return null

  const handleSave = () => {
    updateUser(user.id, {
      avatar,
      notificationPreferences: {
        progressUpdates,
        evaluationStatus,
      },
    })
    toast({ title: 'Sucesso', description: 'Configurações do perfil salvas com sucesso.' })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setAvatar(url)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Configurações do Perfil</h2>

      <Card>
        <CardHeader>
          <CardTitle>Personalização de Avatar</CardTitle>
          <CardDescription>
            Escolha uma imagem para identificar seu perfil no painel de contas.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="h-24 w-24 border-2 border-slate-200">
              <AvatarImage
                src={avatar || `https://img.usecurling.com/ppl/thumbnail?seed=${user.id}`}
              />
              <AvatarFallback className="text-2xl">
                {user.name.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-3 flex-1 w-full">
              <Label
                htmlFor="avatar-upload"
                className="flex items-center gap-2 cursor-pointer w-fit text-primary font-medium border border-primary/20 bg-primary/5 hover:bg-primary/10 px-4 py-2 rounded-md transition-colors"
              >
                <Camera className="w-4 h-4" /> Enviar Nova Foto
              </Label>
              <Input
                id="avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
              <p className="text-xs text-muted-foreground">
                O avatar será visível no Painel Familiar e na barra de navegação.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" /> Preferências de Notificações
          </CardTitle>
          <CardDescription>
            Gerencie quais alertas deseja receber para este perfil específico.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between border-b pb-4">
            <div className="space-y-0.5">
              <Label className="text-base">Atualizações de Progresso</Label>
              <p className="text-sm text-muted-foreground">
                Receba alertas quando áreas de avaliação forem concluídas no portal.
              </p>
            </div>
            <Switch checked={progressUpdates} onCheckedChange={setProgressUpdates} />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Status de Avaliação</Label>
              <p className="text-sm text-muted-foreground">
                Seja avisado quando o professor aprovar ou solicitar revisão de exames.
              </p>
            </div>
            <Switch checked={evaluationStatus} onCheckedChange={setEvaluationStatus} />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end pt-2">
        <Button onClick={handleSave} size="lg">
          Salvar Modificações
        </Button>
      </div>
    </div>
  )
}
