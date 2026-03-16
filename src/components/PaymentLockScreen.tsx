import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAppStore } from '@/stores/useAppStore'
import { ExamRecord } from '@/types'
import { Lock, Copy, UploadCloud } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export function PaymentLockScreen({ exam }: { exam: ExamRecord }) {
  const { registerPayment } = useAppStore()
  const [file, setFile] = useState<File | null>(null)

  const handleUpload = () => {
    if (!file) return
    registerPayment(exam.id)
    toast({ title: 'Comprovante Enviado', description: 'Seu comprovante está em análise.' })
  }

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300">
      <Card className="w-full max-w-lg shadow-2xl border-amber-200 overflow-hidden animate-in zoom-in-95 duration-500">
        <CardHeader className="bg-amber-400 text-center pb-8 pt-10 border-b border-amber-500 relative">
          <div className="absolute inset-0 opacity-10 bg-[url('https://img.usecurling.com/p/800/400?q=geometric%20pattern&color=yellow')] mix-blend-overlay"></div>
          <div className="mx-auto w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-md relative z-10">
            <Lock className="w-8 h-8 text-amber-600" />
          </div>
          <CardTitle className="text-3xl text-amber-950 font-black relative z-10 tracking-tight">
            Avaliação Concluída!
          </CardTitle>
          <CardDescription className="text-amber-900 font-bold text-lg mt-2 relative z-10">
            Próximo Passo: Taxa de Exame
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-8 space-y-6 bg-white">
          <p className="text-slate-600 text-center font-medium">
            Seu professor finalizou sua avaliação prática com sucesso. Para liberar o material da
            prova teórica e prosseguir, realize o pagamento da taxa.
          </p>

          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center text-sm border-b border-slate-200 pb-3">
              <span className="text-slate-500 font-bold uppercase tracking-wider">Valor:</span>
              <span className="text-2xl font-black text-slate-800">R$ 150,00</span>
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                Chave PIX (CNPJ)
              </Label>
              <div className="flex gap-2">
                <Input
                  readOnly
                  value="31752041000168"
                  className="bg-white font-mono text-lg font-bold text-center tracking-widest"
                />
                <Button
                  variant="outline"
                  className="shrink-0 border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                  onClick={() => {
                    navigator.clipboard.writeText('31752041000168')
                    toast({ title: 'Copiado!' })
                  }}
                >
                  <Copy className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label className="font-bold text-slate-700">Anexar Comprovante</Label>
            <div className="border-2 border-dashed border-indigo-200 rounded-xl p-8 flex flex-col items-center justify-center bg-indigo-50/30 hover:bg-indigo-50 transition-colors relative cursor-pointer group">
              <Input
                type="file"
                accept="image/*,.pdf"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <UploadCloud className="w-10 h-10 text-indigo-400 mb-3 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold text-indigo-900 text-center px-4">
                {file ? file.name : 'Clique para selecionar o comprovante'}
              </span>
            </div>
          </div>

          <Button
            className="w-full h-14 text-lg font-bold bg-indigo-600 hover:bg-indigo-700 shadow-md"
            disabled={!file}
            onClick={handleUpload}
          >
            Enviar para Validação
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
