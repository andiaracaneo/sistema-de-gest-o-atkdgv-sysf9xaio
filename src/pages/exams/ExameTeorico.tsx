import { Navigate, useParams, useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { TheoryExamInline } from '@/components/dashboard/TheoryExamInline'
import { ExamMirrorDialog } from '@/components/dashboard/ExamMirrorDialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2, FileText, Lock } from 'lucide-react'

export default function ExameTeorico() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { exams, user } = useAppStore()

  if (!user) return null
  const exam = exams.find((e) => e.id === id)

  if (!exam) return <Navigate to="/exames" replace />
  if (user.role === 'student' && exam.studentId !== user.id) {
    return <Navigate to="/exames" replace />
  }

  const isCompleted = ['theory_done', 'evaluated', 'approved', 'rejected'].includes(exam.status)

  if (isCompleted) {
    return (
      <div className="max-w-3xl mx-auto py-10 px-4 space-y-6 animate-in fade-in slide-in-from-bottom-4">
        <Card className="border-indigo-200 shadow-sm text-center pt-8 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-indigo-500" />
          <CardContent className="space-y-6">
            <div className="bg-indigo-50 p-6 rounded-full inline-block mx-auto mb-2">
              <Lock className="w-12 h-12 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Prova Submetida</h2>
              <p className="text-slate-600 max-w-md mx-auto">
                Este exame teórico já foi concluído e gerou uma nota final. Por regras de
                integridade de dados (Immutability), a prova encontra-se bloqueada (Somente
                Leitura).
              </p>
            </div>

            <div className="flex items-center justify-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="font-semibold text-slate-700">Sua Nota:</span>
              <span className="text-2xl font-black text-indigo-600">{exam.theoreticalScore}%</span>
            </div>

            <div className="flex justify-center gap-4 pt-4 border-t border-slate-100">
              <Button variant="outline" onClick={() => navigate('/exames')} className="w-40">
                Voltar
              </Button>
              <ExamMirrorDialog exam={exam}>
                <Button className="w-48 bg-indigo-600 hover:bg-indigo-700">
                  <FileText className="w-4 h-4 mr-2" />
                  Ver Espelho da Prova
                </Button>
              </ExamMirrorDialog>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <TheoryExamInline examId={id as string} onComplete={() => navigate('/exames')} />
    </div>
  )
}
