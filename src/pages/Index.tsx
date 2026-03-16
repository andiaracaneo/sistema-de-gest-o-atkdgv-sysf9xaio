import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { useToast } from '@/hooks/use-toast'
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
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { LogIn } from 'lucide-react'
import logoImg from '../assets/logo-atkdgv_2022-ed746.png'

export default function Index() {
  const navigate = useNavigate()
  const { login } = useAppStore()
  const { toast } = useToast()

  const [mode, setMode] = useState('standard')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [internalRole, setInternalRole] = useState('admin')
  const [isLoading, setIsLoading] = useState(false)

  const handleModeChange = (newMode: string) => {
    setMode(newMode)
    setPassword('')
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      const loginEmail =
        mode === 'standard'
          ? email
          : internalRole === 'admin'
            ? 'admin@atkdgv.com'
            : 'manuela@atkdgv.com'

      const result = login(loginEmail, password)
      setIsLoading(false)

      if (result.success) {
        if (result.multiple) {
          navigate('/select-profile', { state: { email: loginEmail } })
        } else {
          navigate('/dashboard')
        }
      } else {
        toast({
          title: 'Acesso Negado',
          description: result.error || 'Verifique suas credenciais e tente novamente.',
          variant: 'destructive',
        })
      }
    }, 800)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col items-center space-y-4">
          <img
            src={logoImg}
            alt="ATK DGV Logo"
            className="h-32 w-auto object-contain drop-shadow-xl transition-transform hover:scale-105 duration-300"
          />
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold text-primary tracking-tight">
              Associação de Taekwondo
            </h1>
            <p className="text-muted-foreground font-medium">da Grande Vitória</p>
          </div>
        </div>

        <Card className="border-2 shadow-lg bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/75">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl text-center">Acessar Conta</CardTitle>
            <CardDescription className="text-center">
              Selecione o seu perfil e insira suas credenciais
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleLogin}>
            <CardContent>
              <Tabs value={mode} onValueChange={handleModeChange} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="standard">Alunos & Profs</TabsTrigger>
                  <TabsTrigger value="internal">Gestão Interna</TabsTrigger>
                </TabsList>

                <TabsContent value="standard" className="space-y-4 mt-0">
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required={mode === 'standard'}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Senha</Label>
                      <Link to="#" className="text-sm font-medium text-primary hover:underline">
                        Esqueceu a senha?
                      </Link>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required={mode === 'standard'}
                    />
                  </div>
                  <div className="flex items-center space-x-2 pt-2">
                    <Checkbox id="remember" />
                    <Label
                      htmlFor="remember"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Lembrar-me neste dispositivo
                    </Label>
                  </div>
                </TabsContent>

                <TabsContent value="internal" className="space-y-4 mt-0">
                  <div className="space-y-2">
                    <Label htmlFor="internalRole">Perfil de Acesso</Label>
                    <Select value={internalRole} onValueChange={setInternalRole}>
                      <SelectTrigger id="internalRole">
                        <SelectValue placeholder="Selecione o perfil interno" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Administrativo</SelectItem>
                        <SelectItem value="master">Mestra Manoela Feliz</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="internalPassword">Senha Mestre</Label>
                    <Input
                      id="internalPassword"
                      type="password"
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required={mode === 'internal'}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground pt-2">
                    Acesso exclusivo para membros da diretoria e gestão administrativa.
                  </p>
                </TabsContent>
              </Tabs>
            </CardContent>

            <CardFooter className="flex flex-col space-y-4 pt-4 border-t border-slate-100/50">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  'Autenticando...'
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" /> Entrar no Sistema
                  </>
                )}
              </Button>
              {mode === 'standard' && (
                <div className="text-center text-sm text-muted-foreground">
                  Não tem uma conta?{' '}
                  <Link to="/register" className="font-medium text-primary hover:underline">
                    Cadastre-se
                  </Link>
                </div>
              )}
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
