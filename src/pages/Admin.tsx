import { useAppStore } from '@/stores/useAppStore'
import { Navigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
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
import { ShieldAlert } from 'lucide-react'

const chartData = [
  { faixa: 'Branca', alunos: 40 },
  { faixa: 'Amarela', alunos: 30 },
  { faixa: 'Verde', alunos: 25 },
  { faixa: 'Azul', alunos: 15 },
  { faixa: 'Vermelha', alunos: 10 },
  { faixa: 'Preta', alunos: 8 },
]

const chartConfig = {
  alunos: { label: 'Alunos', color: 'hsl(var(--primary))' },
}

const pieData = [
  { name: 'Estudantes Rede Pública', value: 65, color: 'hsl(var(--chart-1))' },
  { name: 'Estudantes Rede Privada', value: 35, color: 'hsl(var(--chart-4))' },
]

export default function Admin() {
  const { user, users, approveAdmin, rejectAdmin } = useAppStore()

  // Protect Admin route
  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }

  const pendingAdmins = users.filter((u) => u.role === 'admin' && u.status === 'pending')
  const isSuperAdmin = user?.email === 'andiaracaneo10@gmail.com'

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Painel Administrativo</h2>

      {isSuperAdmin && pendingAdmins.length > 0 && (
        <Card className="border-amber-200 shadow-sm animate-fade-in-down">
          <CardHeader className="bg-amber-50/50 pb-4 border-b border-amber-100">
            <CardTitle className="text-amber-800 flex items-center gap-2 text-lg">
              <ShieldAlert className="w-5 h-5" />
              Aprovações de Administradores Pendentes
            </CardTitle>
            <CardDescription className="text-amber-700/80">
              Usuários aguardando liberação para acessar os recursos administrativos do sistema.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Nome</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingAdmins.map((admin) => (
                  <TableRow key={admin.id}>
                    <TableCell className="font-medium">{admin.name}</TableCell>
                    <TableCell>{admin.email}</TableCell>
                    <TableCell className="text-amber-600 font-medium">Pendente</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                        onClick={() => rejectAdmin(admin.id)}
                      >
                        Recusar
                      </Button>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white"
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
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Faixa</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="faixa" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Bar dataKey="alunos" fill="var(--color-alunos)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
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

      <Card>
        <CardHeader>
          <CardTitle>Configurações do Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Módulo de edição do Banco de Questões em desenvolvimento.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
