import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { UploadCloud, Copy, Lock, CreditCard } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'

export function PaymentInline({ examId }: { examId: string }) {
  const { registerPayment } = useAppStore()
  const [file, setFile] = useState<File | null>(null)

  const handleUpload = () => {
    if (!file) return
    registerPayment(examId)
    toast({
      title: 'Comprovante Enviado',
      description: 'Seu comprovante foi enviado e está em análise.',
    })
  }

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl border-2 border-amber-200 shadow-sm animate-in fade-in zoom-in-95 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-bl-full -z-10 opacity-50" />

      <div className="flex items-center gap-3 mb-6">
        <div className="bg-amber-100 p-2.5 rounded-full">
          <CreditCard className="w-6 h-6 text-amber-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-amber-950">Taxa de Exame</h3>
          <p className="text-sm text-amber-700 font-medium">
            Libere a Missão Final (Prova Teórica)
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
          <div className="flex justify-between items-center text-sm border-b border-slate-200 pb-3">
            <span className="text-slate-500 font-bold uppercase tracking-wider">
              Valor do Exame:
            </span>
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
                className="bg-white font-mono font-bold text-center tracking-widest"
              />
              <Button
                variant="outline"
                className="shrink-0 border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                onClick={() => {
                  navigator.clipboard.writeText('31752041000168')
                  toast({ title: 'Chave copiada!' })
                }}
              >
                <Copy className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-3 flex flex-col justify-center">
          <Label className="font-bold text-slate-700">Anexar Comprovante de Pagamento</Label>
          <div className="border-2 border-dashed border-indigo-200 rounded-xl p-6 flex flex-col items-center justify-center bg-indigo-50/30 hover:bg-indigo-50 transition-colors relative cursor-pointer group flex-1">
            <Input
              type="file"
              accept="image/*,.pdf"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <UploadCloud className="w-8 h-8 text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold text-indigo-900 text-center px-2">
              {file ? file.name : 'Clique para selecionar o arquivo'}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-100 flex justify-end">
        <Button
          className="w-full sm:w-auto h-12 text-base font-bold bg-indigo-600 hover:bg-indigo-700 shadow-md"
          disabled={!file}
          onClick={handleUpload}
        >
          <Lock className="w-4 h-4 mr-2" /> Confirmar Pagamento
        </Button>
      </div>
    </div>
  )
}
