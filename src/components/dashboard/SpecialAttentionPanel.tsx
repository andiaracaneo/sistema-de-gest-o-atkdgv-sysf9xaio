import { useMemo } from 'react'
import { ExamRecord } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, TrendingDown } from 'lucide-react'

interface Props {
  scopedExams: ExamRecord[]
}

export function SpecialAttentionPanel({ scopedExams }: Props) {
  const { users } = useAppStore()

  const alerts = useMemo(() => {
    const list: any[] = []

    // Group exams by student
    const examsByStudent: Record<string, ExamRecord[]> = {}
    scopedExams.forEach((e) => {
      if (e.criteriaDetails) {
        if (!examsByStudent[e.studentId]) examsByStudent[e.studentId] = []
        examsByStudent[e.studentId].push(e)
      }
    })

    // Analyze consecutive low scores
    Object.entries(examsByStudent).forEach(([studentId, userExams]) => {
      if (userExams.length >= 2) {
        // Sort oldest to newest
        userExams.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        const last = userExams[userExams.length - 1]
        const prev = userExams[userExams.length - 2]

        const failingItems: string[] = []
        Object.entries(last.criteriaDetails!).forEach(([key, currentVal]) => {
          const prevVal = prev.criteriaDetails![key]
          if (prevVal && currentVal.score < 7 && prevVal.score < 7) {
            failingItems.push(key)
          }
        })

        if (failingItems.length > 0) {
          const student = users.find((u) => u.id === studentId)
          if (student) {
            list.push({ student, items: failingItems, lastExamDate: last.date })
          }
        }
      }
    })

    return list
  }, [scopedExams, users])

  return (
    <Card className="border-red-100 shadow-sm overflow-hidden">
      <CardHeader className="bg-red-50/70 pb-3 border-b border-red-100">
        <CardTitle className="text-red-800 flex items-center gap-2 text-lg">
          <AlertTriangle className="w-5 h-5 text-red-600" /> Painel de Atenção Especial
        </CardTitle>
        <p className="text-xs text-red-700/80 mt-1">
          Alunos com notas consecutivas abaixo da média (Menor que 7) nos mesmos itens técnicos.
        </p>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        {alerts.length === 0 ? (
          <div className="text-sm text-slate-500 text-center py-6 bg-slate-50 rounded-lg border border-dashed">
            Nenhum aluno requerendo atenção especial recorrente no momento.
          </div>
        ) : (
          alerts.map((a, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row justify-between sm:items-center p-4 bg-white border border-red-200 rounded-lg gap-3 shadow-sm hover:border-red-300 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="bg-red-100 p-2 rounded-full mt-0.5">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">{a.student.name}</p>
                  <p className="text-xs font-medium text-red-600 mt-1 uppercase tracking-wider">
                    Dificuldade Crônica em:
                  </p>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {a.items.map((item: string) => (
                      <Badge
                        key={item}
                        variant="outline"
                        className="border-red-200 text-red-800 bg-red-50 text-[10px]"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <Badge className="w-fit shrink-0 bg-red-600 hover:bg-red-700">Foco em Treino</Badge>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
