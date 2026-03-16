import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AlertCircle, MessageSquare, CheckCircle2, CheckSquare } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { useNavigate } from 'react-router-dom'
import { AffiliateBadge, getBeltClass, getCertificateStatus } from './DashboardUtils'
import { ChatDialog } from '../ChatDialog'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/hooks/use-toast'

import { GamificationOverview } from './GamificationOverview'
import { AnnouncementBoard } from './AnnouncementBoard'
import { AchievementsGallery } from './AchievementsGallery'
import { TaekwondoQuiz } from './TaekwondoQuiz'
import { Ranking } from './Ranking'
import { KnowledgeBattles } from './KnowledgeBattles'
import { LearningPanel } from './LearningPanel'
import { MemorialGallery } from './MemorialGallery'
import { LittleMasterMissions } from './LittleMasterMissions'

export function StudentDashboard() {
  const { user, users, exams, messages, updateUser } = useAppStore()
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
  const activeExam = myExams.find(
    (e) => !['approved', 'rejected', 'theory_done'].includes(e.status),
  )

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
    toast({ title: 'Documento salvo', description: 'Atestado médico atualizado com sucesso.' })
    setCertFile(null)
  }

  const age = user.birthDate
    ? new Date().getFullYear() - new Date(user.birthDate).getFullYear()
    : 99
  const isLittleMaster = age <= 8

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-800">Olá, {user.name}</h2>
          <AffiliateBadge code={user.affiliateCode} />
        </div>
        {teacher && (
          <Button
            onClick={() => setChatOpen(true)}
            className="relative shrink-0 shadow-sm"
            variant="outline"
          >
            <MessageSquare className="w-4 h-4 mr-2" /> Falar com Professor
            {unreadCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 px-1.5 min-w-[20px] h-5 rounded-full border-2 border-white"
              >
                {unreadCount}
              </Badge>
            )}
          </Button>
        )}
      </div>

      {/* Automated Status Messaging System for Exams */}
      {activeExam?.status === 'authorized_for_payment' && (
        <Alert className="bg-blue-50 border-blue-200 animate-in fade-in slide-in-from-top-2">
          <CheckSquare className="h-5 w-5 text-blue-600" />
          <AlertTitle className="text-blue-800 font-bold text-lg">
            Autorização Técnica Concedida!
          </AlertTitle>
          <AlertDescription className="text-blue-700 mt-2 space-y-2">
            <p>
              Olá, <strong>{user.name}</strong>! Boas notícias: seu professor autorizou sua
              participação no Exame de Graduação.
            </p>
            <p>
              🔑 <strong>Próximo passo:</strong> Realize o pagamento da taxa via Pix para liberar
              sua prova teórica.
            </p>
            <div className="bg-white/60 p-2 rounded text-sm inline-block border border-blue-100 font-medium">
              Chave Pix: 31752041000168 | Valor: R$ 150,00
            </div>
            <p>Após pagar, anexe o comprovante diretamente no seu portal.</p>
            <Button
              className="mt-3 bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => navigate(`/exames/inscricao/${activeExam.id}`)}
            >
              Realizar Pagamento
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {activeExam?.status === 'payment_under_review' && (
        <Alert className="bg-amber-50 border-amber-200 animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="h-5 w-5 text-amber-600" />
          <AlertTitle className="text-amber-800 font-bold text-lg">
            Comprovante Recebido!
          </AlertTitle>
          <AlertDescription className="text-amber-700 mt-2">
            <p>
              Recebemos seu comprovante, <strong>{user.name}</strong>! ⏳
            </p>
            <p className="mt-1">
              Agora nosso administrativo irá validar o pagamento. Assim que aprovado, sua Prova de
              Graduação será liberada automaticamente no sistema. Fique atento às notificações!
            </p>
          </AlertDescription>
        </Alert>
      )}

      {activeExam?.status === 'theory_unlocked' && (
        <Alert className="bg-green-50 border-green-200 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <AlertTitle className="text-green-800 font-bold text-lg">
            Pagamento Confirmado!
          </AlertTitle>
          <AlertDescription className="text-green-700 mt-2 space-y-3">
            <p>Tudo certo! Seu pagamento foi confirmado. ✅</p>
            <p>
              📝 A prova teórica já está disponível no seu painel. Lembre-se de respondê-la com
              calma, pois ela é parte fundamental da sua nota final. Boa sorte!
            </p>
            <Button
              className="mt-2 bg-green-600 hover:bg-green-700 text-white"
              onClick={() => navigate(`/exames/teorico/${activeExam.id}`)}
            >
              Iniciar Prova Teórica
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {certStatus.status === 'expired' && (
        <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Atestado Vencido</AlertTitle>
          <AlertDescription>
            Seu atestado médico venceu. Providencie um novo documento para continuar treinando.
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue={isLittleMaster ? 'littleMaster' : 'gamification'} className="w-full">
        <TabsList className="flex flex-wrap w-full sm:grid sm:grid-cols-4 h-auto mb-6 bg-slate-200/50 p-1">
          {isLittleMaster ? (
            <TabsTrigger value="littleMaster" className="rounded-md flex-1">
              Pequeno Mestre
            </TabsTrigger>
          ) : (
            <TabsTrigger value="gamification" className="rounded-md flex-1">
              Gamificação
            </TabsTrigger>
          )}
          <TabsTrigger value="academic" className="rounded-md flex-1">
            Acadêmico
          </TabsTrigger>
          <TabsTrigger value="ranking" className="rounded-md flex-1">
            Ranking
          </TabsTrigger>
          <TabsTrigger value="memorial" className="rounded-md flex-1">
            Memorial
          </TabsTrigger>
        </TabsList>

        {isLittleMaster ? (
          <TabsContent value="littleMaster" className="space-y-6 mt-0">
            <LittleMasterMissions />
          </TabsContent>
        ) : (
          <TabsContent value="gamification" className="space-y-6 mt-0">
            <div className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-8 space-y-6">
                <GamificationOverview />
                <AchievementsGallery />
                <TaekwondoQuiz />
                <LearningPanel />
                <KnowledgeBattles />
              </div>
              <div className="md:col-span-4 space-y-6">
                <AnnouncementBoard />
              </div>
            </div>
          </TabsContent>
        )}

        <TabsContent value="academic" className="space-y-6 mt-0">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Sua Graduação</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center py-6">
                <div
                  className={`w-full max-w-[240px] h-16 rounded-md shadow-md flex items-center justify-center font-bold text-xl mb-4 ${getBeltClass(user.belt)}`}
                >
                  {user.belt}
                </div>
                <p className="text-muted-foreground font-medium">Equipe: {user.team}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Meus Documentos</CardTitle>
                <CardDescription>Status e envio do seu Atestado Médico.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Atestado Médico Atual</Label>
                  {user.medicalCertificateUrl ? (
                    <div
                      className={`flex items-center justify-between text-sm p-3 rounded-md border ${certStatus.bg} ${certStatus.color} border-current border-opacity-20`}
                    >
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span className="truncate max-w-[180px]">{user.medicalCertificateUrl}</span>
                      </span>
                      <Badge
                        variant="outline"
                        className={`${certStatus.bg} ${certStatus.color} border-current border-opacity-30 shrink-0`}
                      >
                        {certStatus.label}
                      </Badge>
                    </div>
                  ) : (
                    <div className="text-sm p-3 rounded-md bg-slate-100 text-slate-500 border border-slate-200">
                      Nenhum documento enviado.
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 items-end mt-4 pt-5 border-t border-slate-100">
                    <div className="space-y-1 flex-1 w-full">
                      <Label className="text-xs text-slate-500">Novo Arquivo</Label>
                      <Input
                        type="file"
                        accept=".pdf,image/*"
                        onChange={(e) => setCertFile(e.target.files?.[0] || null)}
                      />
                    </div>
                    <div className="space-y-1 w-full sm:w-32">
                      <Label className="text-xs text-slate-500">Validade</Label>
                      <Input
                        type="date"
                        value={certDate}
                        onChange={(e) => setCertDate(e.target.value)}
                      />
                    </div>
                    <Button
                      onClick={handleSaveCert}
                      disabled={!certDate}
                      className="w-full sm:w-auto"
                    >
                      Salvar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="ranking" className="mt-0">
          <div className="max-w-2xl mx-auto">
            <Ranking />
          </div>
        </TabsContent>

        <TabsContent value="memorial" className="mt-0">
          <MemorialGallery />
        </TabsContent>
      </Tabs>

      {teacher && <ChatDialog open={chatOpen} onOpenChange={setChatOpen} otherUser={teacher} />}
    </div>
  )
}
