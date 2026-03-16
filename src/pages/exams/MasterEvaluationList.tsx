import { useState, useMemo } from 'react'
import { ExamRecord } from '@/types'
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
import { Users } from 'lucide-react'
import MasterEvaluationDialog from './MasterEvaluationDialog'

interface Props {
  exams: ExamRecord[]
}

export default function MasterEvaluationList({ exams }: Props) {
  const [selectedGroup, setSelectedGroup] = useState<ExamRecord[] | null>(null)

  const authorizedExams = exams.filter((e) => e.status === 'authorized_by_professor')

  const examsByBelt = useMemo(() => {
    const groups: Record<string, typeof authorizedExams> = {}
    authorizedExams.forEach((e) => {
      if (!groups[e.currentBelt]) groups[e.currentBelt] = []
      groups[e.currentBelt].push(e)
    })
    return groups
  }, [authorizedExams])

  return (
    <Card className="border border-slate-200 shadow-sm">
      <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-4">
        <CardTitle className="text-xl text-slate-800">Turmas Autorizadas para Exame</CardTitle>
        <CardDescription>
          Inicie a avaliação prática por grupo de graduação para manter a consistência e agilidade.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-8">
        {Object.keys(examsByBelt).length === 0 ? (
          <div className="text-center py-10 text-slate-500 bg-slate-50 rounded-lg border border-dashed">
            Nenhuma turma aguardando avaliação prática no momento.
          </div>
        ) : (
          Object.entries(examsByBelt).map(([belt, beltExams]) => (
            <div
              key={belt}
              className="space-y-3 bg-white border border-slate-100 p-4 rounded-xl shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-3 border-slate-100">
                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className="text-sm px-3 py-1 bg-indigo-50 text-indigo-700 border-indigo-200 shadow-sm"
                  >
                    {belt}
                  </Badge>
                  <span className="text-sm text-slate-500 font-medium">
                    {beltExams.length} {beltExams.length === 1 ? 'aluno' : 'alunos'}
                  </span>
                </div>
                <Button
                  onClick={() => setSelectedGroup(beltExams)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm w-full sm:w-auto"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Avaliar Turma
                </Button>
              </div>

              <div className="rounded-lg overflow-hidden border border-slate-100">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow>
                      <TableHead>Aluno</TableHead>
                      <TableHead className="text-right">Faixa Pretendida</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {beltExams.map((exam) => (
                      <TableRow key={exam.id} className="hover:bg-slate-50/30">
                        <TableCell className="font-medium text-slate-700">
                          {exam.studentName}
                        </TableCell>
                        <TableCell className="text-slate-600 text-right">
                          {exam.targetBelt}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          ))
        )}
      </CardContent>

      <MasterEvaluationDialog
        exams={selectedGroup}
        open={!!selectedGroup}
        onOpenChange={(o) => !o && setSelectedGroup(null)}
      />
    </Card>
  )
}
