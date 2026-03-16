import { useState, useEffect, useMemo } from 'react'
import { ExamRecord, CriterionEvaluation } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Progress } from '@/components/ui/progress'
import { toast } from '@/hooks/use-toast'
import { CheckCircle2, XCircle, ChevronRight, ChevronLeft, SaveAll } from 'lucide-react'

const CRITERIA_MAP: Record<string, string[]> = {
  'Kids Branca': ['Kibon Dodjá', 'Chagi', 'Raquete', 'Flexibilidade'],
  Branca: ['Dodjá', 'Poomsae 1', 'Poomsae 2', 'Chagi', 'Raquete', 'Flexibilidade'],
  default: ['Técnica Geral', 'Poomsae', 'Kyorugi', 'Quebramento'],
}

const GRADES = ['5', '6', '7', '8', '9', '10']

interface Props {
  exams: ExamRecord[] | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

type GroupScores = Record<string, Record<string, CriterionEvaluation>>

export default function MasterEvaluationDialog({ exams, open, onOpenChange }: Props) {
  const { masterEvaluateExam } = useAppStore()

  const [step, setStep] = useState(0)
  const [scores, setScores] = useState<GroupScores>({})
  const [approvals, setApprovals] = useState<Record<string, boolean>>({})

  const beltName = exams?.[0]?.currentBelt || 'default'
  const criteria = useMemo(() => CRITERIA_MAP[beltName] || CRITERIA_MAP['default'], [beltName])

  const isReviewMode = step === criteria.length

  useEffect(() => {
    if (exams && open) {
      const initialScores: GroupScores = {}
      const initialApprovals: Record<string, boolean> = {}

      exams.forEach((exam) => {
        initialScores[exam.id] = {}
        criteria.forEach((c) => {
          // Initialize with 0 to force user to select a score before proceeding
          initialScores[exam.id][c] = { score: 0, comment: '' }
        })
        initialApprovals[exam.id] = true // Default to approved
      })

      setScores(initialScores)
      setApprovals(initialApprovals)
      setStep(0)
    }
  }, [exams, open, criteria])

  const currentCriterion = criteria[step]

  // Check if all students have been graded for the CURRENT item
  const allCurrentScored = useMemo(() => {
    if (!exams || !currentCriterion || isReviewMode) return true
    return exams.every((exam) => scores[exam.id]?.[currentCriterion]?.score >= 5)
  }, [exams, currentCriterion, scores, isReviewMode])

  const handleScoreChange = (examId: string, val: string) => {
    if (!val) return
    setScores((prev) => ({
      ...prev,
      [examId]: {
        ...prev[examId],
        [currentCriterion]: { ...prev[examId][currentCriterion], score: Number(val) },
      },
    }))
  }

  const handleCommentChange = (examId: string, val: string) => {
    setScores((prev) => ({
      ...prev,
      [examId]: {
        ...prev[examId],
        [currentCriterion]: { ...prev[examId][currentCriterion], comment: val },
      },
    }))
  }

  const calculateAverage = (examId: string) => {
    const studentScores = scores[examId]
    if (!studentScores) return 0
    const vals = Object.values(studentScores)
    if (vals.length === 0) return 0
    return Math.round(vals.reduce((acc, curr) => acc + curr.score, 0) / vals.length)
  }

  const handleSaveAll = () => {
    if (!exams) return

    let approvedCount = 0
    exams.forEach((exam) => {
      const isApproved = approvals[exam.id]
      if (isApproved) approvedCount++
      masterEvaluateExam(exam.id, scores[exam.id], isApproved)
    })

    toast({
      title: 'Avaliação da Turma Concluída',
      description: `${exams.length} alunos avaliados. ${approvedCount} aprovados.`,
      className: 'bg-green-50 border-green-200 text-green-800',
    })

    onOpenChange(false)
  }

  if (!exams || exams.length === 0) return null

  const progressPercentage = ((step + 1) / (criteria.length + 1)) * 100

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-hidden flex flex-col p-0">
        <div className="px-6 pt-6 pb-4 border-b bg-slate-50/50">
          <DialogHeader>
            <DialogTitle className="text-xl text-primary flex items-center gap-2">
              Avaliação de Turma: Faixa {beltName}
            </DialogTitle>
            <DialogDescription>
              {isReviewMode
                ? 'Revise as médias e defina o resultado final para cada aluno.'
                : `Avaliando o item técnico para todos os ${exams.length} alunos do grupo.`}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
              <span>Progresso</span>
              <span>
                {step + 1} de {criteria.length + 1}
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
          {!isReviewMode ? (
            <div className="space-y-6">
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
                <h3 className="text-lg font-bold text-primary tracking-tight">
                  Item Técnico: {currentCriterion}
                </h3>
              </div>

              <div className="space-y-4">
                {exams.map((exam) => (
                  <div
                    key={exam.id}
                    className="p-5 border rounded-xl bg-white shadow-sm relative overflow-hidden flex flex-col md:flex-row gap-6"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500/50" />
                    <div className="w-full md:w-1/3 flex flex-col justify-center">
                      <Label className="text-base font-bold text-slate-800 tracking-tight">
                        {exam.studentName}
                      </Label>
                      <span className="text-xs text-slate-500 mt-1">Alvo: {exam.targetBelt}</span>
                    </div>

                    <div className="flex-1 space-y-4">
                      <div className="space-y-2">
                        <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Nota ({currentCriterion})
                        </Label>
                        <ToggleGroup
                          type="single"
                          value={scores[exam.id]?.[currentCriterion]?.score?.toString() || ''}
                          onValueChange={(v) => handleScoreChange(exam.id, v)}
                          className="justify-start gap-2"
                        >
                          {GRADES.map((g) => (
                            <ToggleGroupItem
                              key={g}
                              value={g}
                              className="w-10 h-10 rounded-lg border bg-slate-50 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:border-primary shadow-sm hover:bg-slate-100 font-medium transition-all"
                            >
                              {g}
                            </ToggleGroupItem>
                          ))}
                        </ToggleGroup>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Observações (Opcional)
                        </Label>
                        <Textarea
                          placeholder="Feedback técnico..."
                          value={scores[exam.id]?.[currentCriterion]?.comment || ''}
                          onChange={(e) => handleCommentChange(exam.id, e.target.value)}
                          className="h-16 resize-none bg-slate-50 border-slate-200 focus-visible:ring-primary/20 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Revisão Final da Turma</h3>
              {exams.map((exam) => {
                const avg = calculateAverage(exam.id)
                const isApproved = approvals[exam.id]
                return (
                  <div
                    key={exam.id}
                    className="p-4 border rounded-xl bg-white shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
                  >
                    <div>
                      <Label className="text-base font-bold text-slate-800">
                        {exam.studentName}
                      </Label>
                      <div className="text-sm text-slate-500 mt-1">
                        Média Final:{' '}
                        <span
                          className={`font-bold ${avg >= 7 ? 'text-green-600' : 'text-red-600'}`}
                        >
                          {avg}
                        </span>
                      </div>
                    </div>
                    <div className="flex bg-slate-100 p-1 rounded-lg">
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`rounded-md px-4 ${
                          !isApproved
                            ? 'bg-white shadow-sm text-red-600 font-bold'
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                        onClick={() => setApprovals((p) => ({ ...p, [exam.id]: false }))}
                      >
                        <XCircle className="w-4 h-4 mr-2" /> Reprovar
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`rounded-md px-4 ${
                          isApproved
                            ? 'bg-white shadow-sm text-green-600 font-bold'
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                        onClick={() => setApprovals((p) => ({ ...p, [exam.id]: true }))}
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Aprovar
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-background flex justify-between items-center z-10">
          <Button
            variant="outline"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="font-medium"
          >
            <ChevronLeft className="w-4 h-4 mr-2" /> Anterior
          </Button>

          {!isReviewMode ? (
            <Button
              onClick={() => setStep((s) => s + 1)}
              disabled={!allCurrentScored}
              className="bg-primary text-primary-foreground font-medium min-w-[140px]"
            >
              Próximo Item <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleSaveAll}
              className="bg-green-600 hover:bg-green-700 text-white font-medium min-w-[140px]"
            >
              <SaveAll className="w-4 h-4 mr-2" /> Finalizar Turma
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
