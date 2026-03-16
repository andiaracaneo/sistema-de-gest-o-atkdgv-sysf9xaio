import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from '@/hooks/use-toast'
import { Bell, Camera, UserCircle } from 'lucide-react'
import { User } from '@/types'

export default function Settings() {
  const { user, updateUser } = useAppStore()

  const [avatar, setAvatar] = useState(user?.avatar || '')
  const [progressUpdates, setProgressUpdates] = useState(
    user?.notificationPreferences?.progressUpdates ?? true,
  )
  const [evaluationStatus, setEvaluationStatus] = useState(
    user?.notificationPreferences?.evaluationStatus ?? true,
  )

  const [formData, setFormData] = useState<Partial<User>>(user || {})

  if (!user) return null

  const handleSaveProfile = () => {
    updateUser(user.id, {
      avatar,
      notificationPreferences: {
        progressUpdates,
        evaluationStatus,
      },
    })
    toast({ title: 'Sucesso', description: 'Configurações de perfil salvas com sucesso.' })
  }

  const handleSaveData = () => {
    updateUser(user.id, formData)
    toast({
      title: 'Dados Atualizados',
      description: 'Suas informações pessoais foram atualizadas.',
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setAvatar(url)
    }
  }

  const updateForm = (field: keyof User, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      <h2 className="text-2xl font-bold tracking-tight">Configurações e Perfil</h2>

      <Tabs defaultValue="perfil" className="w-full">
        <TabsList className="mb-6 grid w-full sm:w-auto sm:inline-grid grid-cols-2">
          <TabsTrigger value="perfil">Perfil e Notificações</TabsTrigger>
          {user.role === 'student' && <TabsTrigger value="dados">Meus Dados</TabsTrigger>}
        </TabsList>

        <TabsContent value="perfil" className="space-y-6 mt-0">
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
            <CardFooter className="flex justify-end pt-6 border-t bg-slate-50">
              <Button onClick={handleSaveProfile} size="lg">
                Salvar Perfil
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {user.role === 'student' && (
          <TabsContent value="dados" className="space-y-6 mt-0">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCircle className="w-5 h-5 text-primary" /> Meus Dados Cadastrais
                </CardTitle>
                <CardDescription>
                  Mantenha suas informações pessoais e de endereço atualizadas na associação.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label>Nome Completo</Label>
                    <Input
                      value={formData.name || ''}
                      onChange={(e) => updateForm('name', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>E-mail</Label>
                    <Input
                      value={formData.email || ''}
                      onChange={(e) => updateForm('email', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Academia / Unidade</Label>
                    <Input value={formData.team || ''} disabled className="bg-muted" />
                  </div>
                  <div className="space-y-1">
                    <Label>Faixa Atual</Label>
                    <Input value={formData.belt || ''} disabled className="bg-muted" />
                  </div>
                  <div className="space-y-1">
                    <Label>Data de Nascimento</Label>
                    <Input
                      type="date"
                      value={formData.birthDate || ''}
                      onChange={(e) => updateForm('birthDate', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>CPF</Label>
                    <Input
                      value={formData.cpf || ''}
                      onChange={(e) => updateForm('cpf', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Telefone / WhatsApp</Label>
                    <Input
                      value={formData.phone || ''}
                      onChange={(e) => updateForm('phone', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>RG</Label>
                    <Input
                      value={formData.rg || ''}
                      onChange={(e) => updateForm('rg', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Órgão Emissor</Label>
                    <Input
                      value={formData.issuingBody || ''}
                      onChange={(e) => updateForm('issuingBody', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Nacionalidade</Label>
                    <Input
                      value={formData.nationality || ''}
                      onChange={(e) => updateForm('nationality', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Naturalidade</Label>
                    <Input
                      value={formData.placeOfBirth || ''}
                      onChange={(e) => updateForm('placeOfBirth', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Profissão</Label>
                    <Input
                      value={formData.profession || ''}
                      onChange={(e) => updateForm('profession', e.target.value)}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t space-y-4">
                  <h3 className="font-semibold text-slate-800">Endereço</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <Label>CEP</Label>
                      <Input
                        value={formData.zipCode || ''}
                        onChange={(e) => updateForm('zipCode', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <Label>Rua / Avenida</Label>
                      <Input
                        value={formData.address || ''}
                        onChange={(e) => updateForm('address', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Número</Label>
                      <Input
                        value={formData.addressNumber || ''}
                        onChange={(e) => updateForm('addressNumber', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Complemento</Label>
                      <Input
                        value={formData.addressComplement || ''}
                        onChange={(e) => updateForm('addressComplement', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Bairro</Label>
                      <Input
                        value={formData.neighborhood || ''}
                        onChange={(e) => updateForm('neighborhood', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <Label>Cidade</Label>
                      <Input
                        value={formData.city || ''}
                        onChange={(e) => updateForm('city', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Estado</Label>
                      <Input
                        value={formData.state || ''}
                        onChange={(e) => updateForm('state', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end pt-6 border-t bg-slate-50">
                <Button onClick={handleSaveData} size="lg">
                  Salvar Dados
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
