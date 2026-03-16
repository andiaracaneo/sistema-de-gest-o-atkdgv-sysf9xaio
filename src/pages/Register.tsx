import { useState, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { AlertCircle, CheckCircle2, Building, CreditCard, UploadCloud, Key } from 'lucide-react'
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

  const needsPayment = data.role === 'student' || data.role === 'teacher'
  const isManagement = data.role === 'admin' || data.role === 'master'

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!data.role) return setError('Selecione o perfil de acesso primeiro.')
    if (needsPayment && !receiptFile) return setError('Anexe o comprovante de pagamento.')

    if (!data.name || !data.email || !data.password)
      return setError('Preencha os campos obrigatórios básicos.')

    if (isManagement) {
      if (!data.approvalKey) return setError('A chave de aprovação é obrigatória.')
      if (data.approvalKey !== 'Impulsionamento2026')
        return setError('Chave de aprovação inválida.')
    }

    if (data.role === 'student') {
      if (!data.birthDate || !data.cpf || !data.phone || !data.belt)
        return setError('Preencha os dados obrigatórios do aluno.')
      if (!validateCPF(data.cpf)) return setError('CPF do aluno inválido.')

      if (age !== null && age < 18) {
        if (!data.responsibleCpf) return setError('CPF do responsável é obrigatório para menores.')
        if (!validateCPF(data.responsibleCpf)) return setError('CPF do responsável inválido.')
      }

      if (!data.termsAccepted) return setError('Aceite os Termos de Responsabilidade.')
    }

    const { approvalKey, ...userData } = data

    const ok = registerUser({
      ...userData,
      role: userData.role as Role,
      team: userData.role !== 'admin' ? 'Equipe Padrão' : undefined,
      status: 'active',
      belt:
        userData.role === 'student'
          ? (userData.belt as Belt)
          : userData.role === 'teacher'
            ? 'Preta'
            : undefined,
    } as any)

    if (!ok) return setError('Já existe um perfil com este mesmo nome, e-mail ou CPF.')

    if (isManagement) {
      setSuccessMsg('Cadastro aprovado! Redirecionando...')
      setTimeout(() => navigate('/dashboard'), 2000)
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 relative py-10">
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://img.usecurling.com/p/1200/800?q=martial%20arts&color=blue')] bg-cover bg-center mix-blend-multiply" />
      <div className="z-10 w-full max-w-4xl p-4 animate-fade-in-up">
        <Card className="border-0 shadow-xl overflow-hidden">
          <CardHeader className="bg-slate-50 border-b pb-6">
            <CardTitle>Crie sua Conta - ATKDGV</CardTitle>
            <CardDescription>Preencha os dados abaixo para se filiar à Associação.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {error && (
              <div className="mb-4 flex gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> {error}
              </div>
            )}
            {successMsg && (
              <div className="mb-4 flex gap-2 text-sm text-green-700 bg-green-50 p-3 rounded-md">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" /> {successMsg}
              </div>
            )}

            <form
              onSubmit={onSubmit}
              className={`space-y-6 ${successMsg ? 'opacity-50 pointer-events-none' : ''}`}
            >
              <div className="space-y-1 bg-slate-50 p-4 rounded-lg border">
                <Label className="text-base font-semibold">Perfil de Acesso *</Label>
                <Select
                  onValueChange={(v) => {
                    update('role', v)
                    update('belt', '')
                    setError('')
                  }}
                  required
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Selecione o seu perfil na associação..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Aluno</SelectItem>
                    <SelectItem value="teacher">Professor</SelectItem>
                    <SelectItem value="admin">Administrativo</SelectItem>
                    <SelectItem value="master">Mestre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {data.role && (
                <div className="space-y-6 animate-fade-in">
                  {isManagement && (
                    <div className="space-y-6 p-5 bg-slate-50 border rounded-xl shadow-sm">
                      <div className="bg-indigo-50 text-indigo-800 p-4 rounded-md border border-indigo-200">
                        <p className="font-medium text-center">
                          O cadastro para cargos de gestão requer uma chave de aprovação para
                          liberação automática.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3 md:col-span-2 max-w-sm">
                          <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <Key className="w-5 h-5 text-primary" /> Liberação de Acesso
                          </h3>
                          <InputRow
                            f="approvalKey"
                            l="Chave de Aprovação"
                            t="password"
                            r
                            value={data.approvalKey}
                            onChange={update}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {needsPayment && (
                    <div className="space-y-6 p-5 bg-slate-50 border rounded-xl shadow-sm">
                      <div className="bg-amber-50 text-amber-800 p-4 rounded-md border border-amber-200">
                        <p className="font-medium text-center">
                          Antes de dar prosseguimento ao preenchimento deste formulário deverá ser
                          feito o pagamento da taxa de filiação à Associação.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <Building className="w-5 h-5 text-primary" /> Dados Bancários
                          </h3>
                          <div className="text-sm text-slate-700 bg-white p-3 border rounded-md">
                            <p>
                              <strong>CNPJ:</strong> 31.752.041/0001-68
                            </p>
                            <p>
                              <strong>Banco:</strong> 21 - Banestes (Ag: 059 | CC: 33986480)
                            </p>
                            <p className="text-primary font-bold mt-2">PIX: 31752041000168</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-primary" /> Valor Anual
                          </h3>
                          <div className="bg-white p-3 border rounded-md space-y-2">
                            <div className="flex justify-between">
                              <span>Professor</span>
                              <span className="font-bold text-primary">R$ 210,00</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Aluno</span>
                              <span className="font-bold text-primary">R$ 105,00</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 pt-2 border-t">
                        <Label className="font-semibold flex items-center gap-2">
                          <UploadCloud className="w-4 h-4" /> Anexar Comprovante *
                        </Label>
                        <Input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
                          className="bg-white cursor-pointer h-auto py-2"
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputRow f="name" l="Nome Completo" r value={data.name} onChange={update} />
                    <InputRow
                      f="email"
                      l="E-mail"
                      t="email"
                      r
                      value={data.email}
                      onChange={update}
                    />
                    <InputRow
                      f="password"
                      l="Senha"
                      t="password"
                      r
                      value={data.password}
                      onChange={update}
                    />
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

                      <div className="mt-4 p-4 border rounded-md bg-slate-50 text-sm text-slate-600">
                        <p className="font-semibold mb-1 text-slate-800">Termo de Aceite</p>
                        Declaro estar apto para a prática desportiva e isento a Associação de
                        responsabilidade por eventuais lesões.
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="terms"
                          checked={!!data.termsAccepted}
                          onCheckedChange={(c) => update('termsAccepted', c as boolean)}
                        />
                        <label htmlFor="terms" className="text-sm font-medium cursor-pointer">
                          Li e aceito os termos de responsabilidade *
                        </label>
                      </div>
                    </div>
                  )}

                  <div className="pt-6 border-t flex justify-end gap-4 items-center">
                    <Link to="/" className="text-sm text-slate-500 hover:text-primary mr-auto">
                      Voltar ao Login
                    </Link>
                    <Button type="submit" className="h-12 px-8 text-lg font-medium">
                      Concluir Cadastro
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
