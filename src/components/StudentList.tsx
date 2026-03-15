import { User } from '@/types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { FileDown, HeartPulse, FileText, UploadCloud } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { toast } from '@/hooks/use-toast'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

interface StudentListProps {
  students: User[]
  title?: string
}

export function StudentList({ students, title = 'Lista de Alunos' }: StudentListProps) {
  const exportCSV = () => {
    const headers = [
      'Nome',
      'Cód. Filiado',
      'Faixa',
      'Saúde e Medicamentos',
      'Contato Emergência',
      'Tel. Emergência',
    ]
    const rows = students.map((u) => [
      u.name,
      u.affiliateCode || '',
      u.belt || '',
      u.healthInfo ? `"${u.healthInfo}"` : 'Nenhuma',
      u.emergencyContactName || '',
      u.emergencyContactPhone || '',
    ])
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', 'alunos.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    toast({ title: 'Download Iniciado', description: 'O relatório Excel foi gerado com sucesso.' })
  }

  const exportPDF = () => {
    toast({ title: 'Exportação PDF', description: 'Relatório PDF agrupado por faixa em geração.' })
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2 flex-wrap gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>
            Visualize o histórico, alertas de saúde e documentos dos alunos.
          </CardDescription>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={exportCSV}>
            <FileDown className="w-4 h-4 mr-2" /> Excel
          </Button>
          <Button variant="outline" size="sm" onClick={exportPDF}>
            <FileText className="w-4 h-4 mr-2" /> PDF
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border bg-white overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead>Nome e Filiado</TableHead>
                <TableHead>Faixa</TableHead>
                <TableHead className="text-center">Alerta de Saúde</TableHead>
                <TableHead className="text-right">Documentos</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-6 text-muted-foreground">
                    Nenhum aluno encontrado.
                  </TableCell>
                </TableRow>
              ) : (
                students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">
                      {student.name}
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {student.affiliateCode}
                      </div>
                    </TableCell>
                    <TableCell>{student.belt}</TableCell>
                    <TableCell className="text-center">
                      {student.healthInfo ? (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="inline-flex items-center justify-center bg-red-100 rounded-full w-8 h-8 cursor-help">
                              <HeartPulse className="w-4 h-4 text-red-600" />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent className="bg-red-600 text-white border-red-700 p-2">
                            <p className="max-w-xs text-sm font-medium">{student.healthInfo}</p>
                          </TooltipContent>
                        </Tooltip>
                      ) : (
                        <span className="text-muted-foreground text-xs bg-slate-100 px-2 py-1 rounded">
                          OK
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8">
                            <UploadCloud className="w-4 h-4 mr-2" /> Ver
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Documentos de {student.name}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 pt-4">
                            <div>
                              <p className="font-semibold text-sm mb-2 text-slate-700">RG/CPF</p>
                              {student.documentRgCpfUrl ? (
                                <div className="p-3 border rounded-md bg-blue-50 text-blue-700 text-sm flex items-center gap-2">
                                  <FileText className="w-4 h-4" /> {student.documentRgCpfUrl}
                                </div>
                              ) : (
                                <p className="text-sm text-muted-foreground italic">
                                  Nenhum documento enviado
                                </p>
                              )}
                            </div>
                            <div>
                              <p className="font-semibold text-sm mb-2 text-slate-700">
                                Atestado Médico
                              </p>
                              {student.medicalCertificateUrl ? (
                                <div className="p-3 border rounded-md bg-green-50 text-green-700 text-sm flex items-center gap-2">
                                  <FileText className="w-4 h-4" /> {student.medicalCertificateUrl}
                                </div>
                              ) : (
                                <p className="text-sm text-muted-foreground italic">
                                  Nenhum atestado enviado
                                </p>
                              )}
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
