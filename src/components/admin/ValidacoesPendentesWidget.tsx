import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { CheckSquare, FileText, DollarSign } from 'lucide-react'
import { ExamMirrorDialog } from '../dashboard/ExamMirrorDialog'
import { Badge } from '@/components/ui/badge'

export function ValidacoesPendentesWidget() {
  const { payments, exams, verifyPayment, rejectPayment } = useAppStore()

  const pendingPayments = payments.filter((p) => p.status === 'pending')
  const pendingExams = exams.filter((e) => e.status === 'theory_done')

  return (
    <Card className="border-indigo-200 shadow-sm animate-fade-in-down mb-6 bg-white">
      <CardHeader className="bg-indigo-50/50 pb-4 border-b border-indigo-100">
        <CardTitle className="text-indigo-800 flex items-center gap-2 text-lg">
          <CheckSquare className="w-5 h-5" /> Validações Pendentes
        </CardTitle>
        <CardDescription className="text-indigo-700/80">
          Gerencie pagamentos e submissões aguardando ação administrativa ou da Mestra.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-8">
        <div>
          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-600" />
            Comprovantes de Pagamento
          </h4>
          {pendingPayments.length === 0 ? (
            <p className="text-sm text-slate-500 bg-slate-50 p-4 rounded-md border border-dashed">
              Nenhum pagamento pendente de validação.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Aluno</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingPayments.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-bold text-slate-800">{p.studentName}</TableCell>
                    <TableCell>R$ {p.amount.toFixed(2)}</TableCell>
                    <TableCell>{new Date(p.date).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:bg-red-50 border-red-200"
                        onClick={() => rejectPayment(p.id)}
                      >
                        Recusar
                      </Button>
                      <Button
                        size="sm"
                        className="bg-emerald-600 hover:bg-emerald-700"
                        onClick={() => verifyPayment(p.id)}
                      >
                        Aprovar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        <div>
          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600" />
            Exames Teóricos (Aguardando Mestra)
          </h4>
          {pendingExams.length === 0 ? (
            <p className="text-sm text-slate-500 bg-slate-50 p-4 rounded-md border border-dashed">
              Nenhum exame pendente de correção.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Aluno</TableHead>
                  <TableHead>Faixa</TableHead>
                  <TableHead>Nota</TableHead>
                  <TableHead className="text-right">Espelho</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingExams.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell className="font-bold text-slate-800">{e.studentName}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {e.currentBelt} ➔ {e.targetBelt}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-bold text-indigo-600">{e.theoreticalScore}%</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <ExamMirrorDialog exam={e}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                        >
                          <FileText className="w-4 h-4 mr-1.5" /> Ver Prova
                        </Button>
                      </ExamMirrorDialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
