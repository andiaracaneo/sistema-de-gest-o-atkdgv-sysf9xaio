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
import MasterEvaluationDialog from './MasterEvaluationDialog'

interface Props {
  exams: ExamRecord[]
}

export default function MasterEvaluationList({ exams }: Props) {
  const [selectedExam, setSelectedExam] = useState<ExamRecord | null>(null)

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
        <CardTitle className="text-xl text-slate-800">Alunos Autorizados</CardTitle>
        <CardDescription>Selecione um aluno para iniciar a avaliação prática.</CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-8">
        {Object.keys(examsByBelt).length === 0 ? (
          <div className="text-center py-10 text-slate-500 bg-slate-50 rounded-lg border border-dashed">
            Nenhum aluno aguardando avaliação prática no momento.
          </div>
        ) : (
          Object.entries(examsByBelt).map(([belt, beltExams]) => (
            <div key={belt} className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="text-sm px-3 py-1 bg-indigo-50 text-indigo-700 border-indigo-100"
                >
                  {belt}
                </Badge>
                <span className="text-sm text-muted-foreground font-medium">
                  ({beltExams.length} alunos)
                </span>
              </div>
              <div className="rounded-lg border bg-white overflow-hidden shadow-sm">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead>Aluno</TableHead>
                      <TableHead>Faixa Pretendida</TableHead>
                      <TableHead className="text-right">Ação</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {beltExams.map((exam) => (
                      <TableRow key={exam.id} className="hover:bg-slate-50/50">
                        <TableCell className="font-medium text-slate-700">
                          {exam.studentName}
                        </TableCell>
                        <TableCell className="text-slate-600">{exam.targetBelt}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            onClick={() => setSelectedExam(exam)}
                            className="shadow-sm bg-primary text-primary-foreground hover:bg-primary/90"
                          >
                            Avaliar
                          </Button>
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
        exam={selectedExam}
        open={!!selectedExam}
        onOpenChange={(o) => !o && setSelectedExam(null)}
      />
    </Card>
  )
}
