import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { AffiliateBadge, getBeltClass, orderedBelts } from './DashboardUtils'
import { toast } from '@/hooks/use-toast'

export function StudentDashboard() {
  const { user, exams, updateUser } = useAppStore()
  const navigate = useNavigate()

  if (!user) return null

  const myExams = exams.filter((e) => e.studentId === user.id)
  const pendingInvites = myExams.filter((e) => e.status === 'invited')

  const handleUpload = (
    field: 'documentRgCpfUrl' | 'medicalCertificateUrl',
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0]
    if (file) {
      updateUser(user.id, { [field]: file.name })
      toast({
        title: 'Documento atualizado',
        description: 'O arquivo foi salvo com sucesso no seu perfil.',
      })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Olá, {user.name}</h2>
        <AffiliateBadge code={user.affiliateCode} />
      </div>

      {pendingInvites.length > 0 && (
        <Card className="border-l-4 border-l-primary bg-blue-50/50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-primary">
              <AlertCircle className="h-5 w-5" /> Novo Convite de Exame!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 mb-4">
              Você foi convidado para o exame de faixa {pendingInvites[0].targetBelt}.
            </p>
            <Button onClick={() => navigate('/exames')}>Realizar Inscrição</Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Sua Graduação Atual</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <div
              className={`w-full max-w-[200px] h-16 rounded-md shadow-sm flex items-center justify-center font-bold text-xl mb-4 ${getBeltClass(user.belt)}`}
            >
              {user.belt}
            </div>
            <p className="text-muted-foreground text-sm">Equipe: {user.team}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Meus Documentos</CardTitle>
            <CardDescription>
              Envie seu RG/CPF e Atestado Médico para o seu Professor.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>RG/CPF (Frente e Verso)</Label>
              {user.documentRgCpfUrl ? (
                <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 p-2 rounded-md">
                  <CheckCircle2 className="w-4 h-4" /> {user.documentRgCpfUrl}
                </div>
              ) : (
                <Input
                  type="file"
                  accept=".pdf,image/*"
                  onChange={(e) => handleUpload('documentRgCpfUrl', e)}
                />
              )}
            </div>
            <div className="space-y-2">
              <Label>Atestado Médico</Label>
              {user.medicalCertificateUrl ? (
                <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 p-2 rounded-md">
                  <CheckCircle2 className="w-4 h-4" /> {user.medicalCertificateUrl}
                </div>
              ) : (
                <Input
                  type="file"
                  accept=".pdf,image/*"
                  onChange={(e) => handleUpload('medicalCertificateUrl', e)}
                />
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Trilha de Evolução</CardTitle>
            <CardDescription>Seu progresso nas graduações oficiais</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative border-l-2 border-slate-200 ml-3 mt-2 space-y-6">
              {orderedBelts.map((belt, idx) => {
                const currentIdx = orderedBelts.indexOf(user.belt || 'Branca')
                const isAchieved = currentIdx >= idx
                const isCurrent = user.belt === belt
                return (
                  <div key={belt} className="relative pl-6">
                    <div
                      className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 ${isAchieved ? 'bg-primary border-primary' : 'bg-white border-slate-300'} ${isCurrent ? 'ring-4 ring-primary/20' : ''}`}
                    />
                    <p
                      className={`font-medium ${isAchieved ? 'text-slate-900' : 'text-slate-400'}`}
                    >
                      {belt}
                    </p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
