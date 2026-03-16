import { useState } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { toast } from '@/hooks/use-toast'
import { Lock } from 'lucide-react'

export default function Avaliacao() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { exams, user, evaluateExam } = useAppStore()
  const exam = exams.find((e) => e.id === id)

  const [scores, setScores] = useState({
    Poomsae: 8,
    Chute: 8,
    Defesa: 8,
    Sambô: 8,
    Geral: 8,
  })
  const [obs, setObs] = useState('')

  if (!exam || !user) return <div>Exame não encontrado</div>

  if (user.role === 'student') {
    return <Navigate to="/exames" replace />
  }

  if (exam.status === 'approved' || exam.status === 'rejected') {
    return (
      <div className="max-w-3xl mx-auto space-y-6 pt-10 text-center animate-in fade-in">
        <div className="bg-slate-100 p-6 rounded-full inline-block mb-4">
          <Lock className="w-12 h-12 text-slate-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Avaliação Bloqueada</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Esta avaliação já foi concluída e a nota gerada é imutável (Somente Leitura) por questões
          de integridade do sistema.
        </p>
        <div className="pt-6">
          <Button onClick={() => navigate('/exames')} size="lg">
            Voltar aos Exames
          </Button>
        </div>
      </div>
    )
  }

  const handleScoreChange = (key: keyof typeof scores, val: number) => {
    setScores((prev) => ({ ...prev, [key]: val }))
  }

  const handleSave = (approved: boolean) => {
    const vals = Object.values(scores)
    const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)

    const criteriaDetails = {
      Poomsae: { score: scores.Poomsae, comment: '' },
      Chute: { score: scores.Chute, comment: '' },
      Defesa: { score: scores.Defesa, comment: '' },
      Sambô: { score: scores.Sambô, comment: '' },
      Geral: { score: scores.Geral, comment: '' },
    }

    evaluateExam(exam.id, avg, obs, approved, criteriaDetails)
    toast({
      title: approved ? 'Avaliação Concluída' : 'Aluno Reprovado',
      description: approved
        ? 'O aluno foi avaliado com sucesso.'
        : 'Resultado salvo com sucesso no sistema.',
    })

    if (approved) {
      setTimeout(() => {
        toast({
          title: 'Notificação Enviada (WhatsApp)',
          description: `Mensagem enviada para ${exam.studentName} informando aprovação técnica.`,
          className: 'bg-green-50 border-green-200 text-green-800',
        })
      }, 500)
    }

    if (obs.trim().length > 0) {
      setTimeout(() => {
        toast({
          title: 'Notificação Enviada (WhatsApp)',
          description: `Aviso de feedback técnico enviado para ${exam.studentName}.`,
          className: 'bg-blue-50 border-blue-200 text-blue-800',
        })
      }, 1000)
    }

    navigate('/exames')
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" onClick={() => navigate('/exames')}>
          Voltar
        </Button>
        <h2 className="text-2xl font-bold">Avaliação Prática - Mestra</h2>
      </div>

      <Card>
        <CardHeader className="border-b bg-slate-50 pb-6">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl">{exam.studentName}</CardTitle>
              <p className="text-muted-foreground mt-1">Exame para faixa {exam.targetBelt}</p>
            </div>
            {exam.status === 'pending_technical_approval' ? (
              <div className="text-right">
                <span className="text-sm text-slate-500 block">Fase de Avaliação</span>
                <span className="text-xl font-bold text-primary">Técnica Inicial</span>
              </div>
            ) : (
              <div className="text-right">
                <span className="text-sm text-slate-500 block">Nota Teórica</span>
                <span className="text-2xl font-bold text-primary">
                  {exam.theoreticalScore || 0} / 100
                </span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-8 pt-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {(Object.keys(scores) as Array<keyof typeof scores>).map((key) => (
              <div
                key={key}
                className="space-y-4 bg-slate-50 p-4 rounded-lg border border-slate-100"
              >
                <div className="flex justify-between items-center">
                  <Label className="text-base font-semibold">{key}</Label>
                  <span className="text-lg font-bold w-12 text-center bg-white border border-slate-200 p-1 rounded text-primary">
                    {scores[key]}
                  </span>
                </div>
                <Slider
                  value={[scores[key]]}
                  onValueChange={(v) => handleScoreChange(key, v[0])}
                  max={10}
                  min={0}
                  step={1}
                  className="py-2"
                />
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <Label className="text-base font-semibold">Observações Gerais</Label>
            <Textarea
              placeholder="Descreva pontos de melhoria, postura, deficiências técnicas..."
              className="min-h-[120px] resize-none"
              value={obs}
              onChange={(e) => setObs(e.target.value)}
            />
          </div>

          <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 flex items-center justify-between">
            <Label className="text-sm text-slate-600 font-semibold block">
              Média Calculada (Automática):
            </Label>
            <span className="text-2xl font-black text-indigo-700">
              {Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 5)}
            </span>
          </div>

          <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
            <Label className="text-sm text-slate-600 font-semibold block mb-3">
              Assinatura Digital - Avaliadora
            </Label>
            <div className="h-24 bg-white border-2 rounded-md border-dashed border-slate-300 flex items-center justify-center text-slate-400">
              <span className="italic">Assinatura validada por login ({user.name})</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-6 bg-slate-50 gap-4">
          <Button
            variant="outline"
            className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 w-full"
            onClick={() => handleSave(false)}
          >
            Reprovar Aluno
          </Button>
          <Button
            className="bg-green-600 hover:bg-green-700 text-white w-full shadow-sm"
            onClick={() => handleSave(true)}
          >
            {exam.status === 'pending_technical_approval'
              ? 'Aprovar para Pagamento'
              : 'Aprovar Aluno'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
