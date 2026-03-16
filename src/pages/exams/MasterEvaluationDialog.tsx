import { useState, useEffect } from 'react'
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from '@/hooks/use-toast'
import { CheckCircle2, XCircle, TrendingUp, ClipboardCheck } from 'lucide-react'
import { EvolutionChart } from '@/components/exams/EvolutionChart'

const CRITERIA_MAP: Record<string, string[]> = {
  'Kids Branca': ['Kibon Dodjá', 'Chagi', 'Raquete', 'Flexibilidade'],
  Branca: ['Dodjá', 'Poomsae 1', 'Poomsae 2', 'Chagi', 'Raquete', 'Flexibilidade'],
  default: ['Técnica Geral', 'Poomsae', 'Kyorugi', 'Quebramento'],
}

const GRADES = ['5', '6', '7', '8', '9', '10']

interface Props {
  exam: ExamRecord | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function MasterEvaluationDialog({ exam, open, onOpenChange }: Props) {
  const { masterEvaluateExam, exams } = useAppStore()
  const [scores, setScores] = useState<Record<string, CriterionEvaluation>>({})

  const previousExam = exams
    .filter(
      (e) =>
        e.studentId === exam?.studentId &&
        new Date(e.date) < new Date(exam?.date || new Date()) &&
        e.criteriaDetails,
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]

  useEffect(() => {
    if (exam && open) {
      const criteria = CRITERIA_MAP[exam.currentBelt] || CRITERIA_MAP['default']
      const initial: Record<string, CriterionEvaluation> = {}
      criteria.forEach((c) => (initial[c] = { score: 10, comment: '' }))
      setScores(initial)
    }
  }, [exam, open])

  const handleSave = (approved: boolean) => {
    if (!exam) return
    masterEvaluateExam(exam.id, scores, approved)
    toast({
      title: approved ? 'Aluno Aprovado!' : 'Aluno Reprovado',
      description: 'As notas e comentários foram salvos no perfil do aluno.',
    })

    // Simulate Automated WhatsApp Notifications based on User Story
    if (approved) {
      setTimeout(() => {
        toast({
          title: 'Notificação Enviada (WhatsApp)',
          description: `Certificado de Graduação gerado e enviado com sucesso para ${exam.studentName}.`,
          className: 'bg-green-50 border-green-200 text-green-800',
        })
      }, 600)
    }

    const hasComments = Object.values(scores).some((c) => c.comment.trim().length > 0)
    if (hasComments) {
      setTimeout(() => {
        toast({
          title: 'Notificação Enviada (WhatsApp)',
          description: `Aviso de novo feedback técnico enviado para ${exam.studentName}.`,
          className: 'bg-blue-50 border-blue-200 text-blue-800',
        })
      }, 1200)
    }

    onOpenChange(false)
  }

  if (!exam) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader className="border-b pb-4">
          <DialogTitle className="text-xl text-primary flex items-center gap-2">
            Avaliação Prática do Mestre
          </DialogTitle>
          <DialogDescription>
            Avaliando aluno <strong>{exam.studentName}</strong> para a faixa{' '}
            <strong>{exam.targetBelt}</strong>.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="eval" className="w-full mt-2">
          <TabsList className="w-full grid grid-cols-2 mb-4 bg-slate-100 p-1">
            <TabsTrigger value="eval" className="flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4" /> Registrar Notas
            </TabsTrigger>
            <TabsTrigger value="evo" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Comparar Evolução
            </TabsTrigger>
          </TabsList>

          <TabsContent value="eval" className="space-y-6 pt-2 outline-none">
            <div className="space-y-6">
              {Object.entries(scores).map(([criterion, data]) => (
                <div
                  key={criterion}
                  className="space-y-4 p-5 border rounded-xl bg-slate-50/40 shadow-sm relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/30" />
                  <Label className="text-base font-bold text-slate-800 tracking-tight">
                    {criterion}
                  </Label>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Nota Técnica (5 a 10)
                    </Label>
                    <ToggleGroup
                      type="single"
                      value={data.score.toString()}
                      onValueChange={(v) => {
                        if (v)
                          setScores((s) => ({
                            ...s,
                            [criterion]: { ...s[criterion], score: Number(v) },
                          }))
                      }}
                      className="justify-start gap-2"
                    >
                      {GRADES.map((g) => (
                        <ToggleGroupItem
                          key={g}
                          value={g}
                          className="w-12 h-10 rounded-lg border bg-white data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:border-primary shadow-sm hover:bg-slate-100 font-medium transition-all"
                        >
                          {g}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </div>

                  <div className="space-y-2 pt-1">
                    <Label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Observações / Comentários do Mestre
                    </Label>
                    <Textarea
                      placeholder={`Feedback específico sobre o desempenho em ${criterion}...`}
                      value={data.comment}
                      onChange={(e) =>
                        setScores((s) => ({
                          ...s,
                          [criterion]: { ...s[criterion], comment: e.target.value },
                        }))
                      }
                      className="h-20 resize-none bg-white border-slate-200 focus-visible:ring-primary/20 shadow-sm text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="evo" className="pt-2 outline-none">
            <div className="p-4 bg-slate-50 border rounded-xl space-y-4">
              <div className="text-sm text-slate-600">
                Acompanhe a evolução das notas do aluno no exame atual (em preenchimento) comparado
                ao seu último exame finalizado.
              </div>
              <EvolutionChart
                currentScores={scores}
                previousScores={previousExam?.criteriaDetails}
              />
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="gap-3 sm:gap-0 sticky bottom-0 bg-background pt-4 border-t mt-4 pb-2 z-10">
          <Button
            variant="outline"
            className="border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800 font-medium"
            onClick={() => handleSave(false)}
          >
            <XCircle className="w-4 h-4 mr-2" />
            Reprovar
          </Button>
          <Button
            className="bg-green-600 hover:bg-green-700 text-white font-medium shadow-sm"
            onClick={() => handleSave(true)}
          >
            <CheckCircle2 className="w-4 h-4 mr-2" /> Aprovar Aluno
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
