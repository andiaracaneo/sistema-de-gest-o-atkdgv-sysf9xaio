import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { UserPlus } from 'lucide-react'
import logoImg from '../assets/logo-atkdgv_2022-ed746.png'
import { useAppStore } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'

export default function Register() {
  const navigate = useNavigate()
  const { registerUser } = useAppStore()
  const [isLoading, setIsLoading] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [profile, setProfile] = useState('')

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()

    if (!profile) {
      toast({
        title: 'Atenção',
        description: 'Por favor, selecione um perfil de usuário.',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      const success = registerUser({
        name,
        email,
        password,
        role: profile as 'student' | 'teacher',
      })
      setIsLoading(false)

      if (success) {
        toast({ title: 'Conta criada!', description: 'Você já pode acessar o portal.' })
        navigate('/')
      } else {
        toast({ title: 'Erro', description: 'Usuário já cadastrado.', variant: 'destructive' })
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4 py-8">
      <div className="w-full max-w-lg space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col items-center space-y-3">
          <Link to="/">
            <img
              src={logoImg}
              alt="ATK DGV Logo"
              className="h-24 w-auto object-contain drop-shadow-md transition-transform hover:scale-105 duration-300"
            />
          </Link>
        </div>

        <Card className="border-2 shadow-lg bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/75">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Criar Nova Conta</CardTitle>
            <CardDescription className="text-center">
              Preencha os dados abaixo para se cadastrar na ATK DGV
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleRegister}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome Completo</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome completo"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="profile">Perfil de Usuário</Label>
                <Select value={profile} onValueChange={setProfile}>
                  <SelectTrigger id="profile">
                    <SelectValue placeholder="Selecione um perfil" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Aluno</SelectItem>
                    <SelectItem value="teacher">Professor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 pt-2">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  'Criando conta...'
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
        </Card>
      </div>
    </div>
  )
}
