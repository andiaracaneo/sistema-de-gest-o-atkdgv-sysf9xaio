import { useAppStore } from '@/stores/useAppStore'
import { Navigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Check, Clock, ShieldCheck } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export default function Financeiro() {
  const { user, payments, verifyPayment } = useAppStore()

  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }

  const handleVerify = (id: string) => {
    verifyPayment(id)
    toast({
      title: 'Pagamento Confirmado',
      description: 'A prova teórica foi liberada automaticamente para o aluno.',
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Validação Financeira e Exames</h2>
        <p className="text-muted-foreground">
          Verifique os comprovantes para liberar a fase teórica.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Receita de Exames</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              R${' '}
              {payments
                .filter((p) => p.status === 'verified')
                .reduce((a, b) => a + b.amount, 0)
                .toFixed(2)}
            </div>
          </CardContent>
        </Card>
        <Card className="border-amber-200 shadow-sm bg-amber-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-800">
              Validações Pendentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-amber-600">
              {payments.filter((p) => p.status === 'pending').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" /> Análise de Comprovantes
          </CardTitle>
          <CardDescription>
            Ao confirmar o pagamento, o sistema altera o status do exame e desbloqueia o quiz
            teórico.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead>Data de Envio</TableHead>
                <TableHead>Aluno</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status do Comprovante</TableHead>
                <TableHead className="text-right">Ação de Liberação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{new Date(p.date).toLocaleDateString('pt-BR')}</TableCell>
                  <TableCell className="font-medium text-slate-800">{p.studentName}</TableCell>
                  <TableCell>R$ {p.amount.toFixed(2)}</TableCell>
                  <TableCell>
                    {p.status === 'pending' ? (
                      <Badge
                        variant="secondary"
                        className="gap-1 bg-amber-100 text-amber-800 hover:bg-amber-200 border-none"
                      >
                        <Clock className="w-3 h-3" /> Em Análise
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="text-green-700 border-green-300 bg-green-50 gap-1 shadow-sm"
                      >
                        <Check className="w-3 h-3" /> Liberado
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {p.status === 'pending' && (
                      <Button
                        size="sm"
                        onClick={() => handleVerify(p.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Confirmar e Liberar Prova
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              {payments.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center text-muted-foreground py-10 bg-slate-50/50"
                  >
                    Nenhum comprovante enviado.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
