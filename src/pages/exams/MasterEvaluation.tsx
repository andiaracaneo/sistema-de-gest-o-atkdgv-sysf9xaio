import { useAppStore } from '@/stores/useAppStore'
import { Navigate } from 'react-router-dom'
import { Award, FileDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import MasterEvaluationList from './MasterEvaluationList'
import MasterDashboard from './MasterDashboard'

export default function MasterEvaluation() {
  const { user, exams } = useAppStore()

  if (user?.role !== 'master') {
    return <Navigate to="/dashboard" replace />
  }

  const pendingExamsCount = exams.filter((e) => e.status === 'theory_done').length

  const exportAta = () => {
    const evaluatedExams = exams.filter((e) => e.status === 'approved' || e.status === 'rejected')
    const html = `
      <html>
        <head>
          <title>Ata de Exame</title>
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #1e293b; background: #fff; }
            .header { text-align: center; margin-bottom: 40px; }
            h1 { color: #0f172a; margin-bottom: 8px; font-size: 24px; }
            h2 { color: #64748b; font-weight: normal; font-size: 18px; margin-top: 0; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
            th, td { border: 1px solid #cbd5e1; padding: 12px; text-align: left; vertical-align: top; }
            th { background-color: #f1f5f9; color: #334155; font-weight: 600; text-transform: uppercase; font-size: 12px; }
            .approved { color: #15803d; font-weight: bold; }
            .rejected { color: #b91c1c; font-weight: bold; }
            .signature { margin-top: 100px; text-align: center; }
            .signature-line { width: 250px; border-bottom: 1px solid #0f172a; margin: 0 auto 10px; }
            .signature p { margin: 4px 0; color: #475569; font-size: 14px; }
            .item-row { margin-bottom: 6px; padding-bottom: 6px; border-bottom: 1px dashed #e2e8f0; }
            .item-row:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Associação de Taekwondo da Grande Vitória</h1>
            <h2>Ata Oficial de Exame - 1º Exame de 2026</h2>
          </div>
          <table>
            <thead>
              <tr>
                <th>Aluno</th>
                <th>Faixa Atual</th>
                <th>Nova Faixa</th>
                <th>Avaliação dos Itens Técnicos</th>
                <th style="text-align:center">Média</th>
                <th>Resultado Final</th>
              </tr>
            </thead>
            <tbody>
              ${evaluatedExams
                .map((e) => {
                  const details = e.criteriaDetails
                    ? Object.entries(e.criteriaDetails)
                        .map(
                          ([k, v]) => `
                        <div class="item-row">
                          <strong>${k}:</strong> ${v.score} 
                          <span style="color:#64748b; font-size:11px;">— ${v.comment || 'S/ Obs.'}</span>
                        </div>
                      `,
                        )
                        .join('')
                    : 'Sem registros específicos'
                  const statusClass = e.status === 'approved' ? 'approved' : 'rejected'
                  const statusText = e.status === 'approved' ? 'APROVADO' : 'REPROVADO'
                  return `
                  <tr>
                    <td><strong>${e.studentName}</strong></td>
                    <td>${e.currentBelt}</td>
                    <td>${e.targetBelt}</td>
                    <td>${details}</td>
                    <td style="text-align: center; font-weight: bold;">${e.practicalScore || 0}</td>
                    <td class="${statusClass}">${statusText}</td>
                  </tr>
                `
                })
                .join('')}
            </tbody>
          </table>
          <div class="signature">
            <div class="signature-line"></div>
            <p><strong>Mestra Manuela Feliz</strong></p>
            <p>Avaliadora Oficial - Faixa Preta</p>
          </div>
        </body>
      </html>
    `
    const printWin = window.open('', '_blank')
    if (printWin) {
      printWin.document.write(html)
      printWin.document.close()
      printWin.focus()
      setTimeout(() => {
        printWin.print()
      }, 250)
    }
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <Award className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Painel da Mestra</h2>
            <p className="text-muted-foreground">Área exclusiva de avaliação e análise de exames</p>
          </div>
        </div>
        <Button onClick={exportAta} className="bg-primary hover:bg-primary/90 shadow-sm">
          <FileDown className="w-4 h-4 mr-2" />
          Exportar Ata (PDF)
        </Button>
      </div>

      <Tabs defaultValue="avaliacoes" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="avaliacoes" className="relative pr-6">
            Avaliações Pendentes
            {pendingExamsCount > 0 && (
              <span className="absolute top-2 right-2 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="dashboard">Dashboard de Desempenho</TabsTrigger>
        </TabsList>
        <TabsContent value="avaliacoes" className="mt-0 outline-none">
          <MasterEvaluationList exams={exams} />
        </TabsContent>
        <TabsContent value="dashboard" className="mt-0 outline-none">
          <MasterDashboard exams={exams} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
