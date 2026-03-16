import { useState, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { AlertCircle, CheckCircle2, Building, CreditCard, UploadCloud } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Role, Belt } from '@/types'
import { validateCPF, formatCPF } from '@/lib/utils'

const KIDS_BELTS = ['Kids Branca', 'Kids Amarela', 'Kids Azul', 'Kids Vermelha']
const STANDARD_BELTS = [
  'Branca',
  'Amarela',
  'Amarela Ponta Verde',
  'Verde',
  'Verde Ponta Azul',
  'Azul',
  'Azul Ponta Vermelha',
  'Vermelha',
  'Vermelha Ponta Preta',
  'Candidato a Faixa Preta',
]

interface InputRowProps {
  f: string
  l: string
  t?: string
  r?: boolean
  value: any
  onChange: (f: string, v: any) => void
}

const InputRow = ({ f, l, t = 'text', r = false, value, onChange }: InputRowProps) => (
  <div className="space-y-1">
    <Label>
      {l}
      {r && ' *'}
    </Label>
    <Input
      type={t}
      value={value || ''}
      onChange={(e) => onChange(f, e.target.value)}
      required={r}
    />
  </div>
)

export default function Register() {
  const [step, setStep] = useState(1)
  const [receiptFile, setReceiptFile] = useState<File | null>(null)
  const [data, setData] = useState<Record<string, any>>({ role: '' })
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const { registerUser } = useAppStore()
  const navigate = useNavigate()

  const update = (f: string, v: any) => {
    if (f === 'cpf' || f === 'responsibleCpf') v = formatCPF(v)
    setData((p) => ({ ...p, [f]: v }))
  }

  const age = useMemo(() => {
    if (!data.birthDate) return null
    const b = new Date(data.birthDate),
      t = new Date()
    let a = t.getFullYear() - b.getFullYear()
    if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate()))
      a--
    return a
  }, [data.birthDate])

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault()
    if (!receiptFile) {
      return setError('Por favor, anexe o comprovante de pagamento para continuar.')
    }
    setError('')
    setStep(2)
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!data.name || !data.email || !data.password || !data.role)
      return setError('Preencha os campos obrigatórios básicos.')

    if (data.role === 'student') {
      if (!data.birthDate || !data.cpf || !data.phone || !data.belt)
        return setError('Preencha os dados obrigatórios do aluno.')

      if (!validateCPF(data.cpf))
        return setError('CPF inválido. Por favor, verifique os números digitados.')

      if (age !== null && age < 18) {
        if (!data.responsibleCpf) return setError('CPF do responsável é obrigatório para menores.')
        if (!validateCPF(data.responsibleCpf))
          return setError('CPF inválido. Por favor, verifique os números digitados.')
      }

      if (!data.termsAccepted)
        return setError('Você deve ler e aceitar os Termos de Responsabilidade.')
    }

    const ok = registerUser({
      ...data,
      role: data.role as Role,
      team: data.role !== 'admin' ? 'Equipe Padrão' : undefined,
      belt:
        data.role === 'student'
          ? (data.belt as Belt)
          : data.role === 'teacher'
            ? 'Preta'
            : undefined,
    } as any)

    if (!ok) return setError('Já existe um perfil com este mesmo nome, e-mail ou CPF.')

    if (data.role === 'admin') {
      setSuccessMsg('Cadastro realizado! Requer aprovação manual.')
      setTimeout(() => navigate('/'), 6000)
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 relative py-10">
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://img.usecurling.com/p/1200/800?q=martial%20arts&color=blue')] bg-cover bg-center mix-blend-multiply" />
      <div className="z-10 w-full max-w-4xl p-4 animate-fade-in-up">
        <Card className="border-0 shadow-xl overflow-hidden">
          <CardHeader className={step === 1 ? 'bg-slate-50 border-b pb-6' : ''}>
            <CardTitle>{step === 1 ? 'Taxa de Filiação Anual' : 'Crie sua Conta'}</CardTitle>
            <CardDescription>
              {step === 1
                ? 'Passo 1 de 2: Pagamento e Comprovante'
                : 'Passo 2 de 2: Dados do Perfil'}
            </CardDescription>
          </CardHeader>
          <CardContent className={step === 1 ? 'pt-6' : ''}>
            {error && (
              <div className="mb-4 flex gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}
            {successMsg && (
              <div className="mb-4 flex gap-2 text-sm text-green-700 bg-green-50 p-3 rounded-md">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                {successMsg}
              </div>
            )}

            {step === 1 ? (
              <form onSubmit={handleStep1} className="space-y-6">
                <div className="bg-amber-50 text-amber-800 p-4 rounded-md border border-amber-200 shadow-sm">
                  <p className="font-medium text-center">
                    Antes de dar prosseguimento ao preenchimento deste formulário deverá ser feito o
                    pagamento da taxa de filiação à Associação.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4 p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b pb-2">
                      <Building className="w-5 h-5 text-primary" /> Dados Bancários
                    </h3>
                    <div className="space-y-2 text-sm text-slate-700">
                      <p>
                        <span className="font-semibold text-slate-900">Razão Social:</span>{' '}
                        Associação de Taekwondo da Grande Vitória
                      </p>
                      <p>
                        <span className="font-semibold text-slate-900">CNPJ:</span>{' '}
                        31.752.041/0001-68
                      </p>
                      <p>
                        <span className="font-semibold text-slate-900">Banco:</span> 21 - Banestes
                      </p>
                      <p>
                        <span className="font-semibold text-slate-900">Agência:</span> 059
                      </p>
                      <p>
                        <span className="font-semibold text-slate-900">Conta Corrente:</span>{' '}
                        33986480
                      </p>
                      <div className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-md">
                        <p className="text-primary font-bold flex items-center gap-2">
                          <span className="font-semibold text-slate-800">Chave PIX:</span>{' '}
                          31752041000168
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b pb-2">
                      <CreditCard className="w-5 h-5 text-primary" /> VALOR TAXA ANUAL 2026
                    </h3>
                    <div className="space-y-3 mt-4">
                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border shadow-sm">
                        <span className="font-semibold text-slate-700">Professor</span>
                        <span className="font-bold text-xl text-primary">R$ 210,00</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border shadow-sm">
                        <span className="font-semibold text-slate-700">Aluno</span>
                        <span className="font-bold text-xl text-primary">R$ 105,00</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-6 border-t mt-6">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <UploadCloud className="w-5 h-5 text-slate-600" />
                    Anexar comprovante de pagamento *
                  </Label>
                  <div className="flex items-center gap-4">
                    <Input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
                      className="cursor-pointer file:cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 h-auto py-2"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    A administração verificará o documento para aprovação.
                  </p>
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    type="submit"
                    className="h-12 px-8 text-lg font-medium w-full sm:w-auto"
                    disabled={!receiptFile}
                  >
                    Prosseguir com Cadastro
                  </Button>
                </div>

                <div className="text-center text-sm text-slate-600 mt-6 pt-4 border-t">
                  Já possui conta?{' '}
                  <Link to="/" className="text-primary font-semibold hover:underline">
                    Faça login
                  </Link>
                </div>
              </form>
            ) : (
              <form
                onSubmit={onSubmit}
                className={`space-y-6 ${successMsg ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputRow
                    f="name"
                    l="Nome Completo (Identificador Único)"
                    r
                    value={data.name}
                    onChange={update}
                  />
                  <InputRow f="email" l="E-mail" t="email" r value={data.email} onChange={update} />
                  <InputRow
                    f="password"
                    l="Senha"
                    t="password"
                    r
                    value={data.password}
                    onChange={update}
                  />
                  <div className="space-y-1">
                    <Label>Perfil de Acesso *</Label>
                    <Select
                      onValueChange={(v) => {
                        update('role', v)
                        update('belt', '')
                      }}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Aluno</SelectItem>
                        <SelectItem value="teacher">Professor</SelectItem>
                        <SelectItem value="admin">Administrativo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {data.role === 'student' && (
                  <div className="space-y-4 border-t pt-4">
                    <h3 className="font-semibold text-lg text-slate-800">Dados do Aluno</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <InputRow
                        f="birthDate"
                        l="Data de Nascimento"
                        t="date"
                        r
                        value={data.birthDate}
                        onChange={update}
                      />
                      <InputRow f="cpf" l="CPF" r value={data.cpf} onChange={update} />
                      {age !== null && age < 18 && (
                        <InputRow
                          f="responsibleCpf"
                          l="CPF do Responsável"
                          r
                          value={data.responsibleCpf}
                          onChange={update}
                        />
                      )}
                      <InputRow
                        f="phone"
                        l="Telefone/WhatsApp"
                        r
                        value={data.phone}
                        onChange={update}
                      />
                      <div className="space-y-1">
                        <Label>Graduação *</Label>
                        <Select
                          disabled={age === null}
                          onValueChange={(v) => update('belt', v)}
                          value={data.belt || ''}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue
                              placeholder={age === null ? 'Informe nascimento' : 'Selecione...'}
                            />
                          </SelectTrigger>
                          <SelectContent>
                            {(age !== null && age <= 6 ? KIDS_BELTS : STANDARD_BELTS).map((b) => (
                              <SelectItem key={b} value={b}>
                                {b}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <h3 className="font-semibold text-md mt-4 text-slate-800">
                      Termos de Responsabilidade
                    </h3>
                    <div className="bg-slate-50 p-4 rounded-md text-sm text-slate-600 h-24 overflow-y-auto border border-slate-200">
                      <p className="font-semibold mb-1">
                        TERMO DE RESPONSABILIDADE E ACEITE DE RISCOS
                      </p>
                      <p>
                        Declaro estar apto para a prática de artes marciais. Isento a Associação de
                        qualquer responsabilidade por eventuais lesões decorrentes da prática
                        esportiva em treinamentos ou competições.
                      </p>
                    </div>
                    <div className="flex items-start space-x-2 bg-white p-3 border rounded-md shadow-sm">
                      <Checkbox
                        id="terms"
                        checked={!!data.termsAccepted}
                        onCheckedChange={(c) => update('termsAccepted', c as boolean)}
                      />
                      <label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none cursor-pointer mt-0.5"
                      >
                        Li e aceito os termos de responsabilidade{' '}
                        {age !== null && age < 18 ? '(como Responsável Legal)' : ''} *
                      </label>
                    </div>
                  </div>
                )}

                <div className="flex gap-4 pt-4 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12 w-1/3 text-lg"
                    onClick={() => setStep(1)}
                  >
                    Voltar
                  </Button>
                  <Button type="submit" className="w-2/3 h-12 text-lg font-medium">
                    Concluir Cadastro
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
