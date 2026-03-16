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
import { Check, Clock, ShieldCheck, AlertTriangle, X } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { toast } from '@/hooks/use-toast'

export default function Financeiro() {
  const { user, payments, verifyPayment, rejectPayment } = useAppStore()

  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }

  const pendingPayments = payments.filter((p) => p.status === 'pending')

  const handleVerify = (id: string) => {
    verifyPayment(id)
    toast({
      title: 'Pagamento Confirmado',
      description: 'A prova teórica foi liberada automaticamente para o aluno.',
      className: 'bg-green-50 border-green-200 text-green-800',
    })
  }

  const handleReject = (id: string) => {
    rejectPayment(id)
    toast({
      title: 'Pagamento Recusado',
      description: 'O comprovante foi invalidado e o aluno notificado para enviar um novo.',
      variant: 'destructive',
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

      {pendingPayments.length > 0 && (
        <Alert className="bg-amber-100 border-amber-300 animate-in fade-in slide-in-from-top-2">
          <AlertTriangle className="h-5 w-5 text-amber-600" />
          <AlertTitle className="text-amber-800 font-bold">
            Aluno pendente de aprovação de pagamento
          </AlertTitle>
          <AlertDescription className="text-amber-700">
            Você tem {pendingPayments.length} comprovante(s) aguardando validação administrativa
            para liberar o exame.
          </AlertDescription>
        </Alert>
      )}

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
            <div className="text-3xl font-black text-amber-600">{pendingPayments.length}</div>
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
                <TableHead className="text-right">Ações de Liberação</TableHead>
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
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleReject(p.id)}
                          className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 px-2"
                          title="Recusar Comprovante"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleVerify(p.id)}
                          className="bg-green-600 hover:bg-green-700 px-3"
                        >
                          <Check className="w-4 h-4 mr-1.5" /> Confirmar
                        </Button>
                      </div>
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
