import { useState } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { toast } from '@/hooks/use-toast'

export default function Avaliacao() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { exams, user, evaluateExam } = useAppStore()
  const exam = exams.find((e) => e.id === id)

  const [score, setScore] = useState(80)
  const [obs, setObs] = useState('')

  if (!exam || !user) return <div>Exame não encontrado</div>

  // Scoping protection: only teachers and admins can evaluate
  if (user.role === 'student') {
    return <Navigate to="/exames" replace />
  }

  const handleSave = (approved: boolean) => {
    evaluateExam(exam.id, score, obs, approved)
    toast({
      title: approved ? 'Aluno Aprovado!' : 'Aluno Reprovado',
      description: 'Resultado salvo com sucesso no sistema.',
    })

    // Simulate Automated WhatsApp Notifications
    if (approved) {
      setTimeout(() => {
        toast({
          title: 'Notificação Enviada (WhatsApp)',
          description: `Mensagem enviada para ${exam.studentName} informando aprovação.`,
          className: 'bg-green-50 border-green-200 text-green-800',
        })
      }, 500)
    }

    if (obs.trim().length > 0) {
      setTimeout(() => {
        toast({
          title: 'Notificação Enviada (WhatsApp)',
          description: `Aviso de feedback técnico do professor enviado para ${exam.studentName}.`,
          className: 'bg-blue-50 border-blue-200 text-blue-800',
        })
      }, 1000)
    }

    navigate('/exames')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" onClick={() => navigate('/exames')}>
          Voltar
        </Button>
        <h2 className="text-2xl font-bold">Avaliação Prática do Professor</h2>
      </div>

      <Card>
        <CardHeader className="border-b bg-slate-50 pb-6">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl">{exam.studentName}</CardTitle>
              <p className="text-muted-foreground mt-1">Exame para faixa {exam.targetBelt}</p>
            </div>
            <div className="text-right">
              <span className="text-sm text-slate-500 block">Nota Teórica</span>
              <span className="text-2xl font-bold text-primary">{exam.theoreticalScore} / 100</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-8 pt-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label className="text-base font-semibold">
                Pontuação Prática (Técnica / Poomsae / Kyorugi)
              </Label>
              <span className="text-xl font-bold w-16 text-center bg-slate-100 p-1 rounded text-primary">
                {score}
              </span>
            </div>
            <Slider
              value={[score]}
              onValueChange={(v) => setScore(v[0])}
              max={100}
              step={1}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-base font-semibold">Observações do Professor</Label>
            <Textarea
              placeholder="Descreva pontos de melhoria, postura, deficiências técnicas..."
              className="min-h-[140px] resize-none"
              value={obs}
              onChange={(e) => setObs(e.target.value)}
            />
          </div>

          <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
            <Label className="text-sm text-slate-600 font-semibold block mb-3">
              Assinatura Digital - Professor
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
            Aprovar Aluno
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
