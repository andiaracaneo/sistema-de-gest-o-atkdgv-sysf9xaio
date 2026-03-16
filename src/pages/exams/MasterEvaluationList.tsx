import { ExamRecord } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useNavigate } from 'react-router-dom'
import { Clock, ShieldCheck } from 'lucide-react'

export default function MasterEvaluationList({ exams }: { exams: ExamRecord[] }) {
  const navigate = useNavigate()
  const pending = exams.filter((e) => e.status === 'theory_done' || e.status === 'evaluated')

  return (
    <Card className="shadow-sm">
      <CardHeader className="bg-slate-50 border-b pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          Avaliações Pendentes da Mestra ({pending.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {pending.length === 0 ? (
          <div className="text-slate-500 text-center py-10 bg-slate-50 rounded-lg border border-dashed">
            Nenhum exame pendente de avaliação final.
          </div>
        ) : (
          pending.map((e) => (
            <div
              key={e.id}
              className="flex flex-col sm:flex-row justify-between sm:items-center p-4 border rounded-lg gap-4 bg-white shadow-sm hover:border-indigo-300 transition-colors"
            >
              <div>
                <p className="font-bold text-lg text-slate-800">{e.studentName}</p>
                <p className="text-sm font-medium text-slate-500 mt-0.5">
                  {e.currentBelt} ➔ <span className="text-indigo-600">{e.targetBelt}</span>
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Badge variant="secondary" className="gap-1 bg-amber-100 text-amber-800">
                  <Clock className="w-3 h-3" /> Aguardando
                </Badge>
                <Button
                  onClick={() => navigate(`/exames/avaliacao/${e.id}`)}
                  className="bg-indigo-600 hover:bg-indigo-700 shadow-sm"
                >
                  Avaliar Exame
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
