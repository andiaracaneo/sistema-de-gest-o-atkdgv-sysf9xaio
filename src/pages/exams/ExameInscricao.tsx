import { useState } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle2, UploadCloud, Copy } from 'lucide-react'

export default function ExameInscricao() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { exams, user, registerPayment } = useAppStore()
  const exam = exams.find((e) => e.id === id)
  const [step, setStep] = useState('dados')

  if (!exam || !user) return <div>Exame não encontrado</div>

  // Scoping protection: only the student can enroll
  if (user.role === 'student' && exam.studentId !== user.id) {
    return <Navigate to="/exames" replace />
  }

  const handleCopyPix = () => {
    navigator.clipboard.writeText('00.000.000/0001-00')
  }

  const handleFinish = () => {
    registerPayment(exam.id)
    navigate('/exames')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" onClick={() => navigate('/exames')}>
          Voltar
        </Button>
        <h2 className="text-2xl font-bold">Inscrição de Exame</h2>
      </div>

      <Tabs value={step} onValueChange={setStep} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="dados">1. Dados Pessoais</TabsTrigger>
          <TabsTrigger value="pagamento">2. Pagamento</TabsTrigger>
        </TabsList>

        <TabsContent value="dados" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Confirme seus dados</CardTitle>
              <CardDescription>
                Verifique se as informações estão corretas para a emissão do certificado.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Nome Completo</Label>
                <Input defaultValue={exam.studentName} disabled />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input defaultValue={user.email} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Equipe</Label>
                  <Input defaultValue={user.team || 'N/A'} disabled />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Faixa Pretendida</Label>
                <Input defaultValue={exam.targetBelt} disabled className="bg-slate-50 font-bold" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button onClick={() => setStep('pagamento')}>Avançar para Pagamento</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="pagamento" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Taxa de Exame</CardTitle>
              <CardDescription>
                Realize o pagamento para confirmar sua inscrição e liberar a prova teórica.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 flex flex-col items-center justify-center text-center space-y-2">
                <span className="text-sm text-slate-600 uppercase tracking-widest font-semibold">
                  Valor da Inscrição
                </span>
                <span className="text-4xl font-bold text-primary">R$ 150,00</span>
              </div>

              <div className="space-y-4">
                <Label className="text-base">Dados para PIX (Chave CNPJ)</Label>
                <div className="flex gap-2">
                  <Input
                    readOnly
                    value="00.000.000/0001-00"
                    className="font-mono text-center text-lg"
                  />
                  <Button variant="outline" onClick={handleCopyPix}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Associação de Taekwondo da Grande Vitória
                </p>
              </div>

              <div className="border-t pt-6 space-y-4">
                <Label>Envio do Comprovante</Label>
                <div className="border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 cursor-pointer transition-colors">
                  <UploadCloud className="h-8 w-8 mb-2" />
                  <span className="font-medium">Clique para enviar o PDF ou Imagem</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="ghost" onClick={() => setStep('dados')}>
                Voltar
              </Button>
              <Button onClick={handleFinish} className="gap-2">
                <CheckCircle2 className="w-4 h-4" /> Confirmar Inscrição
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
