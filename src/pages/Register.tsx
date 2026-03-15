import { useState, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Role, Belt } from '@/types'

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

export default function Register() {
  const [data, setData] = useState<Record<string, string>>({ role: '' })
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const { registerUser } = useAppStore()
  const navigate = useNavigate()

  const update = (f: string, v: string) => setData((p) => ({ ...p, [f]: v }))

  const age = useMemo(() => {
    if (!data.birthDate) return null
    const b = new Date(data.birthDate),
      t = new Date()
    let a = t.getFullYear() - b.getFullYear()
    if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate()))
      a--
    return a
  }, [data.birthDate])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!data.name || !data.email || !data.password || !data.role)
      return setError('Preencha os campos obrigatórios básicos.')
    if (data.role === 'student') {
      if (!data.birthDate || !data.cpf || !data.phone || !data.belt)
        return setError('Preencha os dados obrigatórios do aluno.')
      if (age !== null && age < 18 && !data.responsibleCpf)
        return setError('CPF do responsável é obrigatório para menores.')
    }
    const ok = registerUser({
      ...data,
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role as Role,
      team: data.role !== 'admin' ? 'Equipe Padrão' : undefined,
      belt:
        data.role === 'student'
          ? (data.belt as Belt)
          : data.role === 'teacher'
            ? 'Preta'
            : undefined,
    } as any)
    if (!ok) return setError('Este e-mail já está em uso.')
    if (data.role === 'admin') {
      setSuccessMsg('Cadastro realizado! Acesso Administrativo requer aprovação manual.')
      setTimeout(() => navigate('/'), 6000)
    } else navigate('/dashboard')
  }

  const InputRow = ({ f, l, t = 'text', r = false }: any) => (
    <div className="space-y-1">
      <Label>
        {l}
        {r && ' *'}
      </Label>
      <Input
        type={t}
        value={data[f] || ''}
        onChange={(e) => update(f, e.target.value)}
        required={r}
      />
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 relative py-10">
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://img.usecurling.com/p/1200/800?q=martial%20arts&color=blue')] bg-cover bg-center mix-blend-multiply" />
      <div className="z-10 w-full max-w-4xl p-4 animate-fade-in-up">
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <CardTitle>Crie sua Conta</CardTitle>
            <CardDescription>Cadastre-se para obter seu Código de Filiado.</CardDescription>
          </CardHeader>
          <CardContent>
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

            <form
              onSubmit={onSubmit}
              className={`space-y-6 ${successMsg ? 'opacity-50 pointer-events-none' : ''}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputRow f="name" l="Nome Completo" r />
                <InputRow f="email" l="E-mail" t="email" r />
                <InputRow f="password" l="Senha" t="password" r />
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
                    <InputRow f="birthDate" l="Data de Nascimento" t="date" r />
                    <InputRow f="cpf" l="CPF" r />
                    <InputRow f="rg" l="RG" />
                    <InputRow f="gender" l="Gênero" />
                    <InputRow f="phone" l="Telefone/WhatsApp" r />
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

                  <h3 className="font-semibold text-md mt-4 text-slate-800">Endereço</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <InputRow f="zipCode" l="CEP" />
                    <div className="md:col-span-2">
                      <InputRow f="address" l="Endereço" />
                    </div>
                    <InputRow f="addressNumber" l="Número" />
                    <InputRow f="neighborhood" l="Bairro" />
                    <InputRow f="city" l="Cidade" />
                    <InputRow f="state" l="Estado" />
                  </div>

                  <h3 className="font-semibold text-md mt-4 text-slate-800">
                    Informações Adicionais e Familiares
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputRow f="healthInfo" l="Alergias/Limitações/Medicamentos Contínuos" />
                    <InputRow f="emergencyContactName" l="Contato de Emergência (Nome)" />
                    <InputRow f="emergencyContactPhone" l="Contato de Emergência (Tel)" />
                    <InputRow f="fathersName" l="Nome do Pai" />
                    <InputRow f="mothersName" l="Nome da Mãe" />
                    <InputRow
                      f="responsibleCpf"
                      l="CPF do Responsável"
                      r={age !== null && age < 18}
                    />
                  </div>

                  <h3 className="font-semibold text-md mt-4 text-slate-800">
                    Documentos Obrigatórios
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label>RG/CPF (Frente e Verso)</Label>
                      <Input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) =>
                          update('documentRgCpfUrl', e.target.files?.[0]?.name || '')
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Atestado Médico</Label>
                      <Input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) =>
                          update('medicalCertificateUrl', e.target.files?.[0]?.name || '')
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full h-12 text-lg font-medium mt-4">
                Concluir Cadastro
              </Button>
            </form>
            <div className="mt-6 text-center text-sm text-slate-600">
              Já possui conta?{' '}
              <Link to="/" className="text-primary font-semibold hover:underline">
                Faça login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
