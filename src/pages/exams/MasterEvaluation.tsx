import { useState, useMemo } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { toast } from '@/hooks/use-toast'
import { Navigate } from 'react-router-dom'
import { Award, CheckCircle2 } from 'lucide-react'

const CRITERIA_MAP: Record<string, string[]> = {
  'Kids Branca': ['Kibon Dodjá', 'Chagi', 'Raquete', 'Flexibilidade'],
  Branca: ['Dodjá', 'Poomsae 1', 'Poomsae 2', 'Chagi', 'Raquete', 'Flexibilidade'],
  default: ['Técnica Geral', 'Poomsae', 'Kyorugi', 'Quebramento'],
}

export default function MasterEvaluation() {
  const { user, exams, masterEvaluateExam } = useAppStore()
  const [selectedExam, setSelectedExam] = useState<any>(null)
  const [scores, setScores] = useState<Record<string, number>>({})

  if (user?.role !== 'master') {
    return <Navigate to="/dashboard" replace />
  }

  const authorizedExams = exams.filter((e) => e.status === 'authorized_by_professor')

  const examsByBelt = useMemo(() => {
    const groups: Record<string, typeof authorizedExams> = {}
    authorizedExams.forEach((e) => {
      if (!groups[e.currentBelt]) groups[e.currentBelt] = []
      groups[e.currentBelt].push(e)
    })
    return groups
  }, [authorizedExams])

  const openEvaluation = (exam: any) => {
    setSelectedExam(exam)
    const criteria = CRITERIA_MAP[exam.currentBelt] || CRITERIA_MAP['default']
    const initial: Record<string, number> = {}
    criteria.forEach((c) => (initial[c] = 80))
    setScores(initial)
  }

  const handleSave = (approved: boolean) => {
    masterEvaluateExam(selectedExam.id, scores, approved)
    toast({
      title: approved ? 'Aluno Aprovado!' : 'Aluno Reprovado',
      description: 'A avaliação foi registrada com sucesso no perfil do aluno.',
    })
    setSelectedExam(null)
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3">
        <Award className="w-8 h-8 text-primary" />
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Painel de Avaliação de Exame</h2>
          <p className="text-muted-foreground">Área exclusiva da Mestra Manuela Feliz</p>
        </div>
      </div>

      <Card className="border-2 border-primary/20 shadow-md">
        <CardHeader className="bg-primary/5 border-b border-primary/10 pb-4">
          <CardTitle className="text-xl text-primary">1º Exame de 2026</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-8">
          {Object.keys(examsByBelt).length === 0 ? (
            <div className="text-center py-10 text-slate-500">
              Nenhum aluno autorizado pelos professores no momento.
            </div>
          ) : (
            Object.entries(examsByBelt).map(([belt, beltExams]) => (
              <div key={belt} className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-sm px-3 py-1 bg-slate-100">
                    {belt}
                  </Badge>
                  <span className="text-sm text-muted-foreground">({beltExams.length} alunos)</span>
                </div>
                <div className="rounded-md border overflow-hidden">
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
                        <TableRow key={exam.id}>
                          <TableCell className="font-medium">{exam.studentName}</TableCell>
                          <TableCell>{exam.targetBelt}</TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" onClick={() => openEvaluation(exam)}>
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
      </Card>

      <Dialog open={!!selectedExam} onOpenChange={(o) => !o && setSelectedExam(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Avaliação Prática - {selectedExam?.studentName}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border">
              <div>
                <span className="block text-xs text-muted-foreground">Faixa Atual</span>
                <span className="font-medium">{selectedExam?.currentBelt}</span>
              </div>
              <div className="text-right">
                <span className="block text-xs text-muted-foreground">Nova Faixa</span>
                <span className="font-bold text-primary">{selectedExam?.targetBelt}</span>
              </div>
            </div>

            <div className="space-y-5">
              <h4 className="font-medium text-sm text-slate-700">Critérios de Avaliação</h4>
              {Object.entries(scores).map(([criterion, value]) => (
                <div key={criterion} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className="text-base">{criterion}</Label>
                    <span className="w-12 text-center bg-slate-100 font-medium py-1 rounded-md text-sm border border-slate-200">
                      {value}
                    </span>
                  </div>
                  <Slider
                    value={[value]}
                    max={100}
                    step={1}
                    onValueChange={(val) => setScores((p) => ({ ...p, [criterion]: val[0] }))}
                  />
                </div>
              ))}
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="destructive" onClick={() => handleSave(false)}>
              Reprovar
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 gap-2 text-white"
              onClick={() => handleSave(true)}
            >
              <CheckCircle2 className="w-4 h-4" /> Aprovar Aluno
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
