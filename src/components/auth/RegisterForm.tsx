import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { CardContent, CardFooter } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { UserPlus, Loader2 } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'
import { formatCPF, validateCPF } from '@/lib/utils'
import { Belt } from '@/types'
import { academies, kidsBelts, regularBelts } from '@/lib/constants'
import { InputField } from '@/components/ui/input-field'

export function RegisterForm() {
  const navigate = useNavigate()
  const { registerUser, instructors, users } = useAppStore()
  const [isLoading, setIsLoading] = useState(false)

  const [f, setF] = useState({
    name: '',
    email: '',
    password: '',
    profile: '',
    cpf: '',
    rg: '',
    birthDate: '',
    address: '',
    addressNumber: '',
    neighborhood: '',
    city: '',
    zipCode: '',
    mentor: '',
    team: '',
    belt: '',
  })

  const age = useMemo(() => {
    if (!f.birthDate) return null
    const [year, month, day] = f.birthDate.split('-').map(Number)
    if (!year || !month || !day) return null
    const dob = new Date(year, month - 1, day)
    const today = new Date()
    let a = today.getFullYear() - dob.getFullYear()
    const m = today.getMonth() - dob.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) a--
    return a
  }, [f.birthDate])

  const availableBelts = useMemo(() => {
    if (age === null) return []
    if (age >= 3 && age <= 6) return kidsBelts
    if (age >= 7) return regularBelts
    return []
  }, [age])

  const handleChange = (field: string, value: string) => {
    setF((prev) => {
      const next = { ...prev, [field]: value }
      if (field === 'birthDate') next.belt = ''
      if (field === 'profile') {
        next.name = ''
        if (value === 'teacher') next.mentor = ''
      }
      return next
    })
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!f.profile)
      return toast({
        title: 'Atenção',
        description: 'Por favor, selecione o Perfil de Usuário.',
        variant: 'destructive',
      })
    if (!f.name || !f.birthDate || !f.email || !f.cpf || !f.rg || !f.password) {
      return toast({
        title: 'Atenção',
        description: 'Por favor, preencha todos os campos obrigatórios (Dados Pessoais e Senha).',
        variant: 'destructive',
      })
    }
    if (f.profile === 'student' && (!f.team || !f.belt || !f.mentor)) {
      return toast({
        title: 'Atenção',
        description: 'Alunos devem selecionar Academia, Faixa e Professor Responsável.',
        variant: 'destructive',
      })
    }
    if (!validateCPF(f.cpf))
      return toast({
        title: 'Atenção',
        description: 'Por favor, insira um CPF válido.',
        variant: 'destructive',
      })

    if (f.profile === 'teacher') {
      const teacherExists = users.some(
        (u) =>
          (u.role === 'teacher' || u.role === 'master') &&
          u.name === f.name &&
          u.status !== 'rejected',
      )
      if (teacherExists) {
        return toast({
          title: 'Erro',
          description: 'Este professor já possui um cadastro ativo no sistema.',
          variant: 'destructive',
        })
      }
    }

    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const payload: any = { ...f, role: f.profile }
      if (f.belt) payload.belt = f.belt as Belt

      const success = registerUser(payload)

      if (success) {
        toast({ title: 'Conta criada!', description: 'Você já pode acessar o portal.' })
        navigate('/dashboard')
      } else {
        toast({ title: 'Erro', description: 'Usuário já cadastrado.', variant: 'destructive' })
      }
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Ocorreu um erro ao processar o cadastro.',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleRegister}>
      <CardContent className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase text-muted-foreground tracking-wider">
            Tipo de Conta
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="profile">
                Perfil de Usuário <span className="text-destructive">*</span>
              </Label>
              <Select
                value={f.profile || undefined}
                onValueChange={(v) => handleChange('profile', v)}
              >
                <SelectTrigger id="profile">
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Aluno</SelectItem>
                  <SelectItem value="teacher">Professor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase text-muted-foreground tracking-wider">
            Dados Pessoais
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {f.profile === 'teacher' ? (
              <div className="space-y-2">
                <Label htmlFor="name">
                  Nome completo do professor <span className="text-destructive">*</span>
                </Label>
                <Select value={f.name || undefined} onValueChange={(v) => handleChange('name', v)}>
                  <SelectTrigger id="name">
                    <SelectValue placeholder="Selecione seu nome..." />
                  </SelectTrigger>
                  <SelectContent>
                    {instructors.map((inst) => (
                      <SelectItem key={inst} value={inst}>
                        {inst}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <InputField
                label="Nome Completo"
                id="name"
                value={f.name}
                onChange={(e: any) => handleChange('name', e.target.value)}
                required
                disabled={!f.profile}
                placeholder={!f.profile ? 'Selecione o perfil primeiro' : ''}
              />
            )}
            <InputField
              label="E-mail"
              id="email"
              type="email"
              value={f.email}
              onChange={(e: any) => handleChange('email', e.target.value)}
              required
            />
            <InputField
              label="Data de Nascimento"
              id="birthDate"
              type="date"
              value={f.birthDate}
              onChange={(e: any) => handleChange('birthDate', e.target.value)}
              required
            />
            <InputField
              label="CPF"
              id="cpf"
              value={f.cpf}
              onChange={(e: any) => handleChange('cpf', formatCPF(e.target.value))}
              placeholder="000.000.000-00"
              maxLength={14}
              required
            />
            <InputField
              label="RG"
              id="rg"
              value={f.rg}
              onChange={(e: any) => handleChange('rg', e.target.value)}
              placeholder="Apenas números ou formato do estado"
              required
            />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase text-muted-foreground tracking-wider">
            Endereço
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <InputField
                label="Rua"
                id="address"
                value={f.address}
                onChange={(e: any) => handleChange('address', e.target.value)}
                required
              />
            </div>
            <InputField
              label="Número"
              id="addressNumber"
              value={f.addressNumber}
              onChange={(e: any) => handleChange('addressNumber', e.target.value)}
              required
            />
            <InputField
              label="Bairro"
              id="neighborhood"
              value={f.neighborhood}
              onChange={(e: any) => handleChange('neighborhood', e.target.value)}
              required
            />
            <InputField
              label="Cidade"
              id="city"
              value={f.city}
              onChange={(e: any) => handleChange('city', e.target.value)}
              required
            />
            <InputField
              label="CEP"
              id="zipCode"
              value={f.zipCode}
              onChange={(e: any) => handleChange('zipCode', e.target.value)}
              placeholder="00000-000"
              required
            />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase text-muted-foreground tracking-wider">
            Informações da Academia
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {f.profile === 'student' && (
              <div className="space-y-2">
                <Label htmlFor="mentor">
                  Professor Responsável <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={f.mentor || undefined}
                  onValueChange={(v) => handleChange('mentor', v)}
                >
                  <SelectTrigger id="mentor">
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent>
                    {instructors.map((inst) => (
                      <SelectItem key={inst} value={inst}>
                        {inst}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="team">
                Academia / Unidade{' '}
                {f.profile === 'student' && <span className="text-destructive">*</span>}
              </Label>
              <Select value={f.team || undefined} onValueChange={(v) => handleChange('team', v)}>
                <SelectTrigger id="team">
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent>
                  {academies.map((ac) => (
                    <SelectItem key={ac} value={ac}>
                      {ac}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="belt">
                Graduação / Faixa Atual{' '}
                {f.profile === 'student' && <span className="text-destructive">*</span>}
              </Label>
              <Select
                disabled={availableBelts.length === 0}
                value={f.belt || undefined}
                onValueChange={(v) => handleChange('belt', v)}
              >
                <SelectTrigger id="belt">
                  <SelectValue
                    placeholder={
                      age === null
                        ? 'Informe a Data de Nascimento'
                        : age < 3
                          ? 'Idade mínima: 3 anos'
                          : 'Selecione a Faixa...'
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {availableBelts.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase text-muted-foreground tracking-wider">
            Segurança
          </h3>
          <InputField
            label="Senha"
            id="password"
            type="password"
            value={f.password}
            onChange={(e: any) => handleChange('password', e.target.value)}
            required
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col space-y-4 pt-4 border-t">
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processando...
            </>
          ) : (
            <>
              <UserPlus className="mr-2 h-4 w-4" /> Cadastrar
            </>
          )}
        </Button>
        <div className="text-center text-sm text-muted-foreground">
          Já possui uma conta?{' '}
          <Link to="/" className="font-medium text-primary hover:underline">
            Faça login
          </Link>
        </div>
      </CardFooter>
    </form>
  )
}
