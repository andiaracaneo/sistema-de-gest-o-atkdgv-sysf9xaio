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

const TRAINING_LOCATIONS = [
  'Manuela Feliz - Academia de Taekwondo (Centro, Vitória)',
  'WS Taekwondo (Santo Antônio, Vitória)',
  'Espaço Combate (Presidente Médici, Cariacica)',
  'CT Pantera Negra (Jardim Carapina, Serra)',
  'Centro Educacional Agostiniano (Centro, Vitória)',
]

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
  'Preta',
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
  const [scrolledToBottom, setScrolledToBottom] = useState(false)
  const { registerUser, instructors } = useAppStore()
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

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget
    if (target.scrollHeight - target.scrollTop <= target.clientHeight + 20) {
      setScrolledToBottom(true)
    }
  }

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
      const requiredStudentFields = [
        'birthDate',
        'cpf',
        'phone',
        'belt',
        'team',
        'mentor',
        'gender',
        'placeOfBirth',
        'nationality',
        'rg',
        'issuingBody',
        'profession',
        'maritalStatus',
        'address',
        'addressNumber',
        'neighborhood',
        'city',
        'state',
        'zipCode',
      ]

      const missingFields = requiredStudentFields.filter(
        (f) => !data[f] || String(data[f]).trim() === '',
      )
      if (missingFields.length > 0)
        return setError('Preencha todos os campos obrigatórios do aluno e endereço.')

      if (!validateCPF(data.cpf)) return setError('CPF do aluno inválido.')

      if (age !== null && age < 18) {
        if (!data.responsibleCpf) return setError('CPF do responsável é obrigatório para menores.')
        if (!validateCPF(data.responsibleCpf)) return setError('CPF do responsável inválido.')
      }

      if (!data.imageTermsAccepted)
        return setError('Aceite o Termo de Autorização de Imagem e Voz.')
    }

    const { approvalKey, stateSelect, ...userData } = data

    const ok = registerUser({
      ...userData,
      role: userData.role as Role,
      status: 'active',
      belt:
        userData.role === 'student'
          ? (userData.belt as Belt)
          : userData.role === 'teacher'
            ? 'Preta'
            : undefined,
    } as any)

    if (!ok) return setError('Já existe um perfil cadastrado com este mesmo nome e e-mail.')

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
                    {data.role === 'teacher' ? (
                      <div className="space-y-1">
                        <Label>Nome Completo *</Label>
                        <Select
                          onValueChange={(v) => update('name', v)}
                          value={data.name || ''}
                          required
                        >
                          <SelectTrigger className="bg-white">
                            <SelectValue placeholder="Selecione o seu nome" />
                          </SelectTrigger>
                          <SelectContent>
                            {instructors.map((i) => (
                              <SelectItem key={i} value={i}>
                                {i}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    ) : (
                      <InputRow f="name" l="Nome Completo" r value={data.name} onChange={update} />
                    )}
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
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="space-y-1 lg:col-span-3">
                          <Label>Professor Correspondente (Mentor) *</Label>
                          <Select
                            onValueChange={(v) => update('mentor', v)}
                            value={data.mentor || ''}
                            required
                          >
                            <SelectTrigger className="bg-white">
                              <SelectValue placeholder="Selecione para qual professor seu cadastro será enviado..." />
                            </SelectTrigger>
                            <SelectContent>
                              {instructors.map((i) => (
                                <SelectItem key={i} value={i}>
                                  {i}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <p className="text-xs text-indigo-600 font-medium">
                            Seu cadastro irá automaticamente para a Arena de Avaliação deste
                            professor.
                          </p>
                        </div>

                        <div className="space-y-1 lg:col-span-3">
                          <Label>Equipe/Local de Treinamento *</Label>
                          <Select
                            onValueChange={(v) => update('team', v)}
                            value={data.team || ''}
                            required
                          >
                            <SelectTrigger className="bg-white">
                              <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                            <SelectContent>
                              {TRAINING_LOCATIONS.map((l) => (
                                <SelectItem key={l} value={l}>
                                  {l}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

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
                        <InputRow f="rg" l="RG" r value={data.rg} onChange={update} />
                        <InputRow
                          f="issuingBody"
                          l="Órgão Emissor"
                          r
                          value={data.issuingBody}
                          onChange={update}
                        />

                        <div className="space-y-1">
                          <Label>Nacionalidade *</Label>
                          <Select
                            onValueChange={(v) => update('nationality', v)}
                            value={data.nationality || ''}
                            required
                          >
                            <SelectTrigger className="bg-white">
                              <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Brasileira">Brasileira</SelectItem>
                              <SelectItem value="Estrangeira">Estrangeira</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <InputRow
                          f="placeOfBirth"
                          l="Naturalidade"
                          r
                          value={data.placeOfBirth}
                          onChange={update}
                        />
                        <InputRow
                          f="profession"
                          l="Profissão"
                          r
                          value={data.profession}
                          onChange={update}
                        />

                        <div className="space-y-1">
                          <Label>Sexo *</Label>
                          <Select
                            onValueChange={(v) => update('gender', v)}
                            value={data.gender || ''}
                            required
                          >
                            <SelectTrigger className="bg-white">
                              <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Masculino">Masculino</SelectItem>
                              <SelectItem value="Feminino">Feminino</SelectItem>
                              <SelectItem value="Outro">Outro</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-1">
                          <Label>Estado Civil *</Label>
                          <Select
                            onValueChange={(v) => update('maritalStatus', v)}
                            value={data.maritalStatus || ''}
                            required
                          >
                            <SelectTrigger className="bg-white">
                              <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Solteiro(a)">Solteiro(a)</SelectItem>
                              <SelectItem value="Casado(a)">Casado(a)</SelectItem>
                              <SelectItem value="Divorciado(a)">Divorciado(a)</SelectItem>
                              <SelectItem value="Viúvo(a)">Viúvo(a)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-1">
                          <Label>Graduação *</Label>
                          <Select
                            disabled={age === null}
                            onValueChange={(v) => update('belt', v)}
                            value={data.belt || ''}
                            required
                          >
                            <SelectTrigger className="bg-white">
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

                      <h3 className="font-semibold text-lg text-slate-800 pt-4 border-t mt-4">
                        Endereço
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <InputRow f="zipCode" l="CEP" r value={data.zipCode} onChange={update} />
                        <div className="md:col-span-2">
                          <InputRow
                            f="address"
                            l="Rua / Avenida"
                            r
                            value={data.address}
                            onChange={update}
                          />
                        </div>
                        <InputRow
                          f="addressNumber"
                          l="Número"
                          r
                          value={data.addressNumber}
                          onChange={update}
                        />
                        <InputRow
                          f="addressComplement"
                          l="Complemento"
                          value={data.addressComplement}
                          onChange={update}
                        />
                        <InputRow
                          f="neighborhood"
                          l="Bairro"
                          r
                          value={data.neighborhood}
                          onChange={update}
                        />
                        <InputRow f="city" l="Cidade" r value={data.city} onChange={update} />

                        <div className="space-y-1">
                          <Label>Estado (UF) *</Label>
                          <Select
                            onValueChange={(v) => {
                              update('stateSelect', v)
                              if (v !== 'Outros') update('state', v)
                              else update('state', '')
                            }}
                            value={data.stateSelect || ''}
                            required
                          >
                            <SelectTrigger className="bg-white">
                              <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Espírito Santo">Espírito Santo</SelectItem>
                              <SelectItem value="Outros">Outros</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {data.stateSelect === 'Outros' && (
                          <div className="md:col-span-2">
                            <InputRow
                              f="state"
                              l="Qual estado?"
                              r
                              value={data.state}
                              onChange={update}
                            />
                          </div>
                        )}
                      </div>

                      <h3 className="font-semibold text-lg text-slate-800 pt-4 border-t mt-4">
                        Termo de Autorização de Imagem e Voz
                      </h3>

                      <div className="mt-4 space-y-3">
                        <div
                          className="h-40 overflow-y-auto p-4 border border-slate-300 rounded-md bg-white text-sm text-slate-600 shadow-inner"
                          onScroll={handleScroll}
                        >
                          <p className="font-bold mb-2 text-slate-800">
                            TERMO DE AUTORIZAÇÃO DE USO DE IMAGEM E VOZ
                          </p>
                          <p className="mb-2">
                            Pelo presente instrumento, eu, titular dos dados informados neste
                            cadastro, AUTORIZO o uso de minha imagem e voz (ou do menor pelo qual
                            sou responsável) à Associação de Taekwondo da Grande Vitória (ATKDGV),
                            de forma gratuita e por prazo indeterminado.
                          </p>
                          <p className="mb-1">A presente autorização abrange o uso em:</p>
                          <ul className="list-decimal pl-5 mb-2 space-y-1">
                            <li>Campanhas promocionais e institucionais;</li>
                            <li>Redes sociais (Instagram, Facebook, YouTube, etc);</li>
                            <li>Materiais impressos e digitais (banners, panfletos, site);</li>
                            <li>Divulgação de eventos, exames de faixa e campeonatos.</li>
                          </ul>
                          <p className="mb-2">
                            Declaro ter ciência de que as imagens poderão ser editadas e alteradas,
                            desde que não desvirtuem sua finalidade institucional ou exponham o
                            titular a situações vexatórias.
                          </p>
                          <p>
                            Fica eleito o foro da Comarca de Vitória/ES para dirimir quaisquer
                            dúvidas oriundas deste termo.
                          </p>
                          <br />
                          <br />
                          <br />
                          <p className="text-center italic text-slate-400">--- Fim do Termo ---</p>
                        </div>

                        <div className="flex items-start space-x-2 mt-2">
                          <Checkbox
                            id="imgTerms"
                            checked={!!data.imageTermsAccepted}
                            onCheckedChange={(c) => update('imageTermsAccepted', c as boolean)}
                            disabled={!scrolledToBottom}
                          />
                          <div className="space-y-1">
                            <label
                              htmlFor="imgTerms"
                              className={`text-sm font-medium ${!scrolledToBottom ? 'text-slate-400' : 'cursor-pointer'}`}
                            >
                              Eu li e aceito o Termo de Autorização de Imagem e Voz *
                            </label>
                            {!scrolledToBottom && (
                              <p className="text-xs text-amber-600 font-medium">
                                Role o texto acima até o final para habilitar o aceite.
                              </p>
                            )}
                          </div>
                        </div>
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
