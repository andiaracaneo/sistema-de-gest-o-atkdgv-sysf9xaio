import { useState, useMemo } from 'react'
import { ExamRecord } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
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
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Checkbox } from '@/components/ui/checkbox'
import { Users, CheckCircle2, AlertTriangle, BookOpen } from 'lucide-react'
import MasterEvaluationDialog from './MasterEvaluationDialog'
import { toast } from '@/hooks/use-toast'

interface Props {
  exams: ExamRecord[]
}

export default function MasterEvaluationList({ exams }: Props) {
  const { bulkApproveExams } = useAppStore()
  const [filter, setFilter] = useState<'all' | 'theory_done' | 'pending_final'>('theory_done')
  const [selectedGroup, setSelectedGroup] = useState<ExamRecord[] | null>(null)
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  // Determine exams to show. The Master evaluates primarily those who completed theory.
  const displayExams = useMemo(() => {
    let list = exams.filter(
      (e) => e.status === 'theory_done' || e.status === 'evaluated' || e.status === 'approved',
    )

    if (filter === 'theory_done') list = list.filter((e) => e.status === 'theory_done')
    if (filter === 'pending_final')
      list = list.filter((e) => e.status === 'theory_done' || e.status === 'evaluated')

    return list
  }, [exams, filter])

  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? displayExams.map((e) => e.id) : [])
  }

  const handleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)))
  }

  const handleBulkApprove = () => {
    if (selectedIds.length === 0) return
    bulkApproveExams(selectedIds)
    toast({
      title: 'Aprovação em Massa',
      description: `${selectedIds.length} alunos aprovados com sucesso.`,
      className: 'bg-green-50 border-green-200 text-green-800',
    })
    setSelectedIds([])
  }

  const renderTheoryIndicator = (score?: number) => {
    if (score === undefined) return <Badge variant="outline">N/A</Badge>
    let color = 'bg-red-100 text-red-800 border-red-200'
    let icon = <AlertTriangle className="w-3 h-3 mr-1" />
    if (score >= 70) {
      color = 'bg-green-100 text-green-800 border-green-200'
      icon = <CheckCircle2 className="w-3 h-3 mr-1" />
    } else if (score >= 50) {
      color = 'bg-yellow-100 text-yellow-800 border-yellow-200'
    }

    return (
      <Badge variant="outline" className={`${color} font-bold flex items-center w-fit`}>
        {icon} {score} pts
      </Badge>
    )
  }

  return (
    <Card className="border border-slate-200 shadow-sm">
      <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <CardTitle className="text-xl text-slate-800">Avaliação Final da Mestra</CardTitle>
          <CardDescription>
            Avalie turmas ou realize aprovações em massa para alunos com teoria concluída.
          </CardDescription>
        </div>

        <Tabs
          value={filter}
          onValueChange={(v) => setFilter(v as any)}
          className="w-full sm:w-auto"
        >
          <TabsList className="grid grid-cols-3 h-9">
            <TabsTrigger value="all" className="text-xs">
              Todos
            </TabsTrigger>
            <TabsTrigger value="theory_done" className="text-xs">
              Aguardando Avaliação
            </TabsTrigger>
            <TabsTrigger value="pending_final" className="text-xs">
              Pendente Final
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>

      <CardContent className="pt-6 space-y-4">
        {selectedIds.length > 0 && (
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 flex items-center justify-between animate-in slide-in-from-top-2">
            <span className="text-indigo-800 font-medium text-sm">
              {selectedIds.length} aluno(s) selecionado(s)
            </span>
            <Button
              size="sm"
              onClick={handleBulkApprove}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" /> Aprovar Selecionados
            </Button>
          </div>
        )}

        <div className="rounded-lg overflow-hidden border border-slate-200 bg-white">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow>
                <TableHead className="w-[40px] text-center">
                  <Checkbox
                    checked={displayExams.length > 0 && selectedIds.length === displayExams.length}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Aluno</TableHead>
                <TableHead>Faixa Alvo</TableHead>
                <TableHead>Nota Teórica</TableHead>
                <TableHead>Status Final</TableHead>
                <TableHead className="text-right">Ações Individuais</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayExams.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                    Nenhum aluno encontrado para este filtro.
                  </TableCell>
                </TableRow>
              ) : (
                displayExams.map((exam) => (
                  <TableRow key={exam.id} className="hover:bg-slate-50/40">
                    <TableCell className="text-center">
                      <Checkbox
                        checked={selectedIds.includes(exam.id)}
                        onCheckedChange={(c) => handleSelectOne(exam.id, c as boolean)}
                      />
                    </TableCell>
                    <TableCell className="font-bold text-slate-800">{exam.studentName}</TableCell>
                    <TableCell className="text-slate-600 font-medium">{exam.targetBelt}</TableCell>
                    <TableCell>{renderTheoryIndicator(exam.theoreticalScore)}</TableCell>
                    <TableCell>
                      {exam.status === 'approved' ? (
                        <span className="text-green-600 font-bold text-xs uppercase tracking-wider">
                          Aprovado
                        </span>
                      ) : exam.status === 'rejected' ? (
                        <span className="text-red-600 font-bold text-xs uppercase tracking-wider">
                          Reprovado
                        </span>
                      ) : (
                        <span className="text-slate-400 font-medium text-xs uppercase tracking-wider">
                          Pendente
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {exam.status !== 'approved' && exam.status !== 'rejected' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedGroup([exam])}
                          className="shadow-sm border-slate-300"
                        >
                          <Users className="w-4 h-4 mr-2" />
                          Avaliação Detalhada
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <MasterEvaluationDialog
        exams={selectedGroup}
        open={!!selectedGroup}
        onOpenChange={(o) => !o && setSelectedGroup(null)}
      />
    </Card>
  )
}
