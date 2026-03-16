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
import { CheckCircle2, UploadCloud, Copy, MapPin, Calendar, CreditCard, Info } from 'lucide-react'

export default function ExameInscricao() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { exams, user, registerPayment } = useAppStore()
  const exam = exams.find((e) => e.id === id)
  const [step, setStep] = useState('dados')

  if (!exam || !user) return <div>Exame não encontrado</div>

  if (user.role === 'student' && exam.studentId !== user.id) {
    return <Navigate to="/exames" replace />
  }

  const handleCopyPix = () => {
    navigator.clipboard.writeText('31752041000168')
  }

  const handleFinish = () => {
    registerPayment(exam.id)
    navigate('/exames')
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" onClick={() => navigate('/exames')}>
          Voltar
        </Button>
        <h2 className="text-2xl font-bold">Inscrição de Exame</h2>
      </div>

      <Tabs value={step} onValueChange={setStep} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="dados">1. Dados e Instruções</TabsTrigger>
          <TabsTrigger value="pagamento">2. Pagamento / Comprovante</TabsTrigger>
        </TabsList>

        <TabsContent value="dados" className="mt-6">
          <Card>
            <CardHeader className="bg-slate-50 border-b border-slate-100">
              <CardTitle>Ficha de Inscrição Oficial</CardTitle>
              <CardDescription>
                Confirme seus dados e leia com atenção as instruções para o exame.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="grid grid-cols-2 gap-4 bg-white p-4 rounded-lg border border-slate-200">
                <div className="space-y-1 col-span-2 sm:col-span-1">
                  <Label className="text-xs text-slate-500">Nome Completo</Label>
                  <p className="font-semibold">{exam.studentName}</p>
                </div>
                <div className="space-y-1 col-span-2 sm:col-span-1">
                  <Label className="text-xs text-slate-500">Faixa Pretendida</Label>
                  <p className="font-bold text-primary">{exam.targetBelt}</p>
                </div>
              </div>

              <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-6 text-blue-900 shadow-sm leading-relaxed space-y-4">
                <p>
                  <strong>Prezados alunos, pais/responsáveis,</strong>
                </p>
                <p>
                  Através dessa Ficha de Inscrição comunicamos que o aluno está apto para participar
                  do <strong>2º Exame de Graduação em 2025</strong>, da Associação de Taekwondo da
                  Grande Vitória, que será realizado:
                </p>

                <ul className="space-y-3 bg-white p-4 rounded-lg border border-blue-100 mt-4">
                  <li className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>LOCAL:</strong> Centro Manuela Feliz (Rua Coutinho Mascarenhas, 19,
                      Centro, Vitória)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Calendar className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>DATA:</strong> 29 de junho de 2025, 9h
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CreditCard className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>PAGAMENTO:</strong> Somente no DINHEIRO (espécie/cédula)! Entregar na
                      sede da ATKDGV (Centro MF) ou ao seu professor/mestre.{' '}
                      <em>(Ou via Pix através deste portal)</em>.
                    </span>
                  </li>
                </ul>

                <div className="bg-red-50 text-red-800 p-3 rounded-lg border border-red-200 font-semibold flex items-center gap-2">
                  <Info className="w-5 h-5 shrink-0" />
                  INSCRIÇÕES E PAGAMENTO ATÉ O DIA 08 DE JUNHO DE 2025!
                </div>

                <p className="text-sm">
                  🤑 <strong>FILIADOS DA ATKDGV</strong> possuem desconto de 5% no valor.
                </p>
                <p className="text-sm">
                  📝 O Teste Comportamental (3 a 7 anos) ou Trabalho Teórico (a partir de 8 anos)
                  será enviado mediante ao pagamento do Exame e o prazo de entrega será até o dia{' '}
                  <strong>20/06/2025!!</strong>
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end border-t pt-6 bg-slate-50">
              <Button onClick={() => setStep('pagamento')}>Avançar para Pagamento</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="pagamento" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Taxa de Exame</CardTitle>
              <CardDescription>
                Realize o pagamento em espécie com seu professor ou via Pix, e anexe o comprovante.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 flex flex-col items-center justify-center text-center space-y-2">
                <span className="text-sm text-slate-600 uppercase tracking-widest font-semibold">
                  Valor da Inscrição
                </span>
                <span className="text-4xl font-bold text-primary">R$ 150,00</span>
                <span className="text-xs text-blue-600 font-medium bg-blue-100 px-2 py-1 rounded">
                  Desconto de 5% já aplicado para filiados ativos
                </span>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-bold text-slate-800">
                  Pagamento via Pix (CNPJ)
                </Label>
                <div className="flex gap-2">
                  <Input
                    readOnly
                    value="31752041000168"
                    className="font-mono text-center text-lg bg-slate-50"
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
                <Label className="text-base font-bold text-slate-800">Envio do Comprovante</Label>
                <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/30 rounded-xl p-8 flex flex-col items-center justify-center text-indigo-500 hover:bg-indigo-50 cursor-pointer transition-colors">
                  <UploadCloud className="h-10 w-10 mb-3 text-indigo-400" />
                  <span className="font-semibold text-indigo-700">
                    Clique para anexar o PDF ou Imagem
                  </span>
                  <span className="text-xs mt-1">
                    Se pagou em dinheiro, tire uma foto do recibo
                  </span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-6 bg-slate-50">
              <Button variant="outline" onClick={() => setStep('dados')}>
                Voltar
              </Button>
              <Button
                onClick={handleFinish}
                className="gap-2 bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle2 className="w-4 h-4" /> Confirmar Pagamento
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
