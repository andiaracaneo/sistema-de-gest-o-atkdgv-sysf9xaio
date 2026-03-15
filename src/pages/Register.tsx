import { useState } from 'react'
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
import { Role } from '@/types'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role | ''>('')
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const { registerUser } = useAppStore()
  const navigate = useNavigate()

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !password || !role) {
      setError('Por favor, preencha todos os campos.')
      return
    }

    const success = registerUser({
      name,
      email,
      password,
      role: role as Role,
      team: role !== 'admin' ? 'Equipe Padrão' : undefined,
      belt: role === 'student' ? 'Branca' : role === 'teacher' ? 'Preta' : undefined,
    })

    if (success) {
      if (role === 'admin') {
        setSuccessMsg(
          'Cadastro realizado com sucesso! O acesso Administrativo requer aprovação manual. Um alerta foi enviado ao gestor. Aguarde.',
        )
        setTimeout(() => navigate('/'), 6000)
      } else {
        navigate('/dashboard')
      }
    } else {
      setError('Este e-mail já está em uso.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 relative overflow-hidden py-10">
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://img.usecurling.com/p/1200/800?q=martial%20arts&color=blue')] bg-cover bg-center mix-blend-multiply"></div>

      <div className="z-10 w-full max-w-md p-4 animate-fade-in-up">
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <CardTitle>Crie sua Conta</CardTitle>
            <CardDescription>
              Cadastre-se para obter seu Código de Filiado e acessar o sistema.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}
            {successMsg && (
              <div className="mb-4 flex items-start gap-2 text-sm text-green-700 bg-green-50 p-3 rounded-md border border-green-200">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{successMsg}</p>
              </div>
            )}
            <form
              onSubmit={handleRegister}
              className={`space-y-4 ${successMsg ? 'opacity-50 pointer-events-none' : ''}`}
            >
              <div className="space-y-2">
                <Label htmlFor="name">Nome Completo</Label>
                <Input
                  id="name"
                  placeholder="João da Silva"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Perfil de Acesso</Label>
                <Select onValueChange={(val) => setRole(val as Role)} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione seu perfil" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Aluno</SelectItem>
                    <SelectItem value="teacher">Professor</SelectItem>
                    <SelectItem value="admin">Administrativo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-lg font-medium mt-6"
                disabled={!!successMsg}
              >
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
