import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Navigate } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, PieChart, Pie, Cell } from 'recharts'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ShieldAlert, UserPlus, UploadCloud, X, Lock, KeyRound } from 'lucide-react'
import { StudentList } from '@/components/StudentList'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { GuideCategory } from '@/types'
import { toast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'
import { ValidacoesPendentesWidget } from '@/components/admin/ValidacoesPendentesWidget'

const chartData = [
  { faixa: 'Branca', alunos: 40 },
  { faixa: 'Amarela', alunos: 30 },
  { faixa: 'Verde', alunos: 25 },
  { faixa: 'Azul', alunos: 15 },
  { faixa: 'Vermelha', alunos: 10 },
  { faixa: 'Preta', alunos: 8 },
]

const pieData = [
  { name: 'Estudantes Rede Pública', value: 65, color: 'hsl(var(--primary))' },
  { name: 'Estudantes Rede Privada', value: 35, color: 'hsl(var(--chart-4))' },
]

export default function Admin() {
  const {
    user,
    users,
    instructors,
    addInstructor,
    removeInstructor,
    technicalGuides,
    addTechnicalGuide,
    approveAdmin,
    rejectAdmin,
    updateSystemPassword,
  } = useAppStore()

  const [newInstructorName, setNewInstructorName] = useState('')
  const [guideTitle, setGuideTitle] = useState('')
  const [guideDesc, setGuideDesc] = useState('')
  const [guideCategory, setGuideCategory] = useState<GuideCategory>('Poomsae')
  const [guideType, setGuideType] = useState<'video' | 'pdf'>('video')
  const [guideUrl, setGuideUrl] = useState('')
  const [masterPassword, setMasterPassword] = useState('')

  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }

  const pendingAdmins = users.filter((u) => u.role === 'admin' && u.status === 'pending')
  const isSuperAdmin = true
  const students = users.filter((u) => u.role === 'student')

  const handleAddInstructor = () => {
    if (!newInstructorName.trim()) return
    addInstructor(newInstructorName.trim())
    setNewInstructorName('')
    toast({
      title: 'Professor Adicionado',
      description: 'O nome já está disponível na lista de seleção.',
    })
  }

  const handleRemoveInstructor = (name: string) => {
    removeInstructor(name)
    toast({
      title: 'Professor Removido',
      description: 'O professor não aparecerá mais na lista de opções.',
    })
  }

  const handleAddGuide = () => {
    if (!guideTitle || !guideDesc || !guideUrl) return
    addTechnicalGuide({
      title: guideTitle,
      description: guideDesc,
      category: guideCategory,
      type: guideType,
      url: guideUrl,
      thumb:
        guideType === 'video'
          ? 'https://img.usecurling.com/p/600/400?q=martial%20arts&color=blue'
          : undefined,
    })
    setGuideTitle('')
    setGuideDesc('')
    setGuideUrl('')
    toast({
      title: 'Conteúdo Adicionado',
      description: 'O material já está disponível no Guia Técnico.',
    })
  }

  const handleUpdateMasterPassword = () => {
    if (!masterPassword || masterPassword.length < 6) {
      toast({
        title: 'Senha Inválida',
        description: 'A nova senha deve ter no mínimo 6 caracteres.',
        variant: 'destructive',
      })
      return
    }
    updateSystemPassword(masterPassword)
    setMasterPassword('')
    toast({
      title: 'Senha Atualizada',
      description: 'A senha institucional dos painéis (Admin/Mestra) foi alterada com sucesso.',
      className: 'bg-green-50 text-green-800 border-green-200',
    })
  }

  return (
    <div className="space-y-6 pb-12 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <ShieldAlert className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-black tracking-tight text-slate-800">Painel Administrativo</h2>
      </div>

      <Tabs defaultValue="geral" className="w-full">
        <TabsList className="mb-6 flex flex-wrap w-full md:w-auto h-auto bg-slate-200/50 p-1">
          <TabsTrigger value="geral" className="py-2.5 flex-1 md:flex-none px-6">
            Visão Geral
          </TabsTrigger>
          <TabsTrigger value="guias" className="py-2.5 flex-1 md:flex-none px-6">
            Guia Técnico
          </TabsTrigger>
          <TabsTrigger value="professores" className="py-2.5 flex-1 md:flex-none px-6">
            Professores
          </TabsTrigger>
          <TabsTrigger value="acesso" className="py-2.5 flex-1 md:flex-none px-6">
            Config. de Acesso
          </TabsTrigger>
        </TabsList>

        <TabsContent value="geral" className="space-y-6 mt-0">
          <ValidacoesPendentesWidget />

          {isSuperAdmin && pendingAdmins.length > 0 && (
            <Card className="border-amber-200 shadow-sm animate-fade-in-down bg-amber-50/30">
              <CardHeader className="pb-4 border-b border-amber-100">
                <CardTitle className="text-amber-800 flex items-center gap-2 text-lg">
                  <ShieldAlert className="w-5 h-5" /> Aprovações de Administradores Pendentes
                </CardTitle>
                <CardDescription className="text-amber-700/80">
                  Usuários aguardando liberação para acessar os recursos da plataforma.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-amber-100">
                      <TableHead>Nome</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Ação</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingAdmins.map((admin) => (
                      <TableRow key={admin.id} className="border-amber-100">
                        <TableCell className="font-medium text-slate-800">{admin.name}</TableCell>
                        <TableCell className="text-slate-600">{admin.email}</TableCell>
                        <TableCell className="text-amber-600 font-medium">Pendente</TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 bg-white"
                            onClick={() => rejectAdmin(admin.id)}
                          >
                            Recusar
                          </Button>
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white shadow-sm"
                            onClick={() => approveAdmin(admin.id)}
                          >
                            Aprovar Acesso
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Distribuição por Faixa</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{ alunos: { label: 'Alunos', color: 'hsl(var(--primary))' } }}
                  className="min-h-[250px] w-full"
                >
                  <BarChart accessibilityLayer data={chartData}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="faixa" tickLine={false} tickMargin={10} axisLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                    <Bar dataKey="alunos" fill="var(--color-alunos)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Impacto Social (Escolaridade)</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center items-center h-[250px]">
                <ChartContainer config={{}} className="h-full w-full">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <StudentList students={students} title="Gestão Geral de Alunos e Saúde" />
        </TabsContent>

        <TabsContent value="guias" className="space-y-6 mt-0">
          <Card className="shadow-sm">
            <CardHeader className="border-b bg-slate-50">
              <CardTitle className="flex items-center gap-2 text-indigo-900">
                <UploadCloud className="w-5 h-5 text-indigo-600" /> Adicionar Material Técnico
              </CardTitle>
              <CardDescription>
                Faça o upload de apostilas em PDF ou links de vídeos instrutivos.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Título do Material</Label>
                  <Input
                    value={guideTitle}
                    onChange={(e) => setGuideTitle(e.target.value)}
                    placeholder="Ex: Chute Ap Chagi Passo a Passo"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Categoria</Label>
                  <Select
                    value={guideCategory}
                    onValueChange={(v) => setGuideCategory(v as GuideCategory)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Poomsae">Poomsae</SelectItem>
                      <SelectItem value="Luta">Luta</SelectItem>
                      <SelectItem value="Defesa Pessoal">Defesa Pessoal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Descrição</Label>
                  <Textarea
                    value={guideDesc}
                    onChange={(e) => setGuideDesc(e.target.value)}
                    placeholder="Breve descrição sobre o conteúdo..."
                  />
                </div>
                <div className="space-y-2">
                  <Label>Tipo de Arquivo</Label>
                  <Select
                    value={guideType}
                    onValueChange={(v) => setGuideType(v as 'video' | 'pdf')}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Vídeo (Link do YouTube/Vimeo)</SelectItem>
                      <SelectItem value="pdf">Documento (PDF)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{guideType === 'video' ? 'Link do Vídeo' : 'URL do PDF'}</Label>
                  <Input
                    value={guideUrl}
                    onChange={(e) => setGuideUrl(e.target.value)}
                    placeholder={guideType === 'video' ? 'https://...' : 'Link para o PDF'}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-slate-50 border-t pt-6 flex justify-end">
              <Button
                onClick={handleAddGuide}
                disabled={!guideTitle || !guideDesc || !guideUrl}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                Publicar no Guia Técnico
              </Button>
            </CardFooter>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">
                Materiais Publicados ({technicalGuides.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Título</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Tipo</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {technicalGuides.map((g) => (
                    <TableRow key={g.id}>
                      <TableCell className="font-medium">{g.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{g.category}</Badge>
                      </TableCell>
                      <TableCell>{g.type === 'video' ? 'Vídeo' : 'PDF'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="professores" className="space-y-6 mt-0">
          <Card className="shadow-sm">
            <CardHeader className="border-b bg-slate-50">
              <CardTitle className="flex items-center gap-2 text-indigo-900">
                <UserPlus className="w-5 h-5 text-indigo-600" /> Gerenciar Professores
              </CardTitle>
              <CardDescription>
                Adicione novos professores à lista oficial para que possam ser escolhidos como
                mentores pelos alunos.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4 items-end max-w-lg">
                <div className="space-y-2 flex-1 w-full">
                  <Label>Nome Completo do Professor</Label>
                  <Input
                    value={newInstructorName}
                    onChange={(e) => setNewInstructorName(e.target.value)}
                    placeholder="Ex: Prof. Silva"
                  />
                </div>
                <Button
                  onClick={handleAddInstructor}
                  disabled={!newInstructorName.trim()}
                  className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700"
                >
                  Adicionar à Lista
                </Button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="font-semibold text-slate-800 mb-4 text-sm">
                  Lista Atual de Professores Autorizados
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {instructors.map((inst, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="bg-slate-100 text-slate-800 hover:bg-slate-200 pl-3 pr-1.5 py-1.5 font-medium border border-slate-200 flex items-center gap-2 transition-colors text-sm"
                    >
                      {inst}
                      <button
                        onClick={() => handleRemoveInstructor(inst)}
                        className="text-slate-400 hover:text-red-600 hover:bg-red-100 rounded-full p-1 transition-colors"
                        title="Remover Professor"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="acesso" className="space-y-6 mt-0">
          <Card className="border-indigo-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 pb-5">
              <CardTitle className="flex items-center gap-2 text-indigo-900">
                <KeyRound className="w-5 h-5 text-indigo-600" /> Senha Mestre Institucional
              </CardTitle>
              <CardDescription className="text-indigo-700/80">
                Atualize a senha de acesso unificada para os perfis de Administrativo e da Mestra
                (Manoela Feliz). Esta senha será usada na aba "Gestão Interna" do Login.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="max-w-md space-y-5">
                <div className="space-y-2">
                  <Label className="text-slate-700 font-bold">Nova Senha Mestre</Label>
                  <Input
                    type="password"
                    value={masterPassword}
                    onChange={(e) => setMasterPassword(e.target.value)}
                    placeholder="Digite a nova senha..."
                    className="font-mono text-lg tracking-widest h-12"
                  />
                  <p className="text-xs text-muted-foreground pt-1">
                    A senha antiga será invalidada imediatamente após a alteração. Guarde-a em um
                    local seguro.
                  </p>
                </div>
                <Button
                  onClick={handleUpdateMasterPassword}
                  className="w-full sm:w-auto h-11 bg-indigo-600 hover:bg-indigo-700 shadow-sm"
                  disabled={masterPassword.length < 6}
                >
                  <Lock className="w-4 h-4 mr-2" /> Salvar Nova Senha
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
