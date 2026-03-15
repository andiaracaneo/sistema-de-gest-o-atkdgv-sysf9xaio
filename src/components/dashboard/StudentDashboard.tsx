import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AlertCircle, CheckCircle2, MessageSquare } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { useNavigate } from 'react-router-dom'
import { AffiliateBadge, getBeltClass, orderedBelts, getCertificateStatus } from './DashboardUtils'
import { toast } from '@/hooks/use-toast'
import { ChatDialog } from '../ChatDialog'
import { Badge } from '@/components/ui/badge'

export function StudentDashboard() {
  const { user, users, exams, updateUser, messages } = useAppStore()
  const navigate = useNavigate()
  const [certFile, setCertFile] = useState<File | null>(null)
  const [certDate, setCertDate] = useState(
    user?.medicalCertificateExpirationDate
      ? new Date(user.medicalCertificateExpirationDate).toISOString().split('T')[0]
      : '',
  )
  const [chatOpen, setChatOpen] = useState(false)

  if (!user) return null

  const myExams = exams.filter((e) => e.studentId === user.id)
  const pendingInvites = myExams.filter((e) => e.status === 'invited')
  const teacher = users.find((u) => u.role === 'teacher' && u.team === user.team)
  const unreadCount = teacher
    ? messages.filter((m) => m.senderId === teacher.id && m.receiverId === user.id && !m.read)
        .length
    : 0
  const certStatus = getCertificateStatus(user.medicalCertificateExpirationDate)

  const handleSaveCert = () => {
    if (!certDate)
      return toast({
        title: 'Atenção',
        description: 'Informe a validade do atestado.',
        variant: 'destructive',
      })
    updateUser(user.id, {
      medicalCertificateUrl: certFile ? certFile.name : user.medicalCertificateUrl,
      medicalCertificateExpirationDate: new Date(certDate).toISOString(),
    })
    toast({ title: 'Documento salvo', description: 'Atestado médico atualizado.' })
    setCertFile(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Olá, {user.name}</h2>
        <AffiliateBadge code={user.affiliateCode} />
      </div>

      {certStatus.status === 'expired' && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Atestado Vencido</AlertTitle>
          <AlertDescription>
            Seu atestado médico venceu. Providencie um novo documento para continuar treinando.
          </AlertDescription>
        </Alert>
      )}
      {certStatus.status === 'expiring' && (
        <Alert className="mb-4 bg-amber-50 border-amber-200 text-amber-800">
          <AlertCircle className="h-4 w-4 text-amber-600" />
          <AlertTitle>Atestado Vencendo</AlertTitle>
          <AlertDescription>Seu atestado médico vencerá em menos de 30 dias.</AlertDescription>
        </Alert>
      )}

      {pendingInvites.length > 0 && (
        <Card className="border-l-4 border-l-primary bg-blue-50/50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-primary">
              <AlertCircle className="h-5 w-5" /> Novo Convite!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate('/exames')}>Realizar Inscrição</Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Sua Graduação</CardTitle>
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
            <CardDescription>Envie seu Atestado Médico para o Professor.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Atestado Médico</Label>
              {user.medicalCertificateUrl && (
                <div
                  className={`flex items-center justify-between text-sm p-2 rounded-md ${certStatus.bg} ${certStatus.color}`}
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> {user.medicalCertificateUrl} (
                    {certStatus.label})
                  </span>
                </div>
              )}
              <div className="flex gap-2 items-end mt-2">
                <div className="space-y-1 flex-1">
                  <Input
                    type="file"
                    accept=".pdf,image/*"
                    onChange={(e) => setCertFile(e.target.files?.[0] || null)}
                  />
                </div>
                <div className="space-y-1 w-32">
                  <Label className="text-xs">Validade</Label>
                  <Input
                    type="date"
                    value={certDate}
                    onChange={(e) => setCertDate(e.target.value)}
                  />
                </div>
                <Button onClick={handleSaveCert} disabled={!certDate}>
                  Salvar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {teacher && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Comunicação</CardTitle>
              <CardDescription>Fale diretamente com seu professor responsável.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setChatOpen(true)} className="relative">
                <MessageSquare className="w-4 h-4 mr-2" /> Falar com Professor
                {unreadCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2 px-1.5 min-w-[20px] h-5 rounded-full"
                  >
                    {unreadCount}
                  </Badge>
                )}
              </Button>
              <ChatDialog open={chatOpen} onOpenChange={setChatOpen} otherUser={teacher} />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
