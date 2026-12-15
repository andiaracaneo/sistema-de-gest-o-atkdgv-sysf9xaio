import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { GraduationCap, Users, ShieldCheck, Crown, LogIn } from 'lucide-react'
import logoImg from '../assets/logo-atkdgv_2022-ed746.png'

const PROFILE_OPTIONS = [
  { value: 'student', label: 'Aluno', icon: GraduationCap },
  { value: 'teacher', label: 'Professor', icon: Users },
  { value: 'admin', label: 'Administrativo', icon: ShieldCheck },
  { value: 'master', label: 'Mestra', icon: Crown },
]

export default function Index() {
  const navigate = useNavigate()
  const { login } = useAppStore()
  const { toast } = useToast()

  const [profile, setProfile] = useState('student')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const isInternal = profile === 'admin' || profile === 'master'

  const handleProfileChange = (newProfile: string) => {
    setProfile(newProfile)
    setPassword('')
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      const result = login(profile, password)
      setIsLoading(false)

      if (result.success) {
        navigate('/dashboard')
      } else {
        toast({
          title: 'Acesso Negado',
          description: result.error || 'Verifique suas credenciais e tente novamente.',
          variant: 'destructive',
        })
      }
    }, 400)
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-slate-50/50 p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-100/[0.04] bg-[size:20px_20px]" />
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10">
        <div className="flex flex-col items-center space-y-4">
          <img
            src={logoImg}
            alt="ATK DGV Logo"
            className="h-32 w-auto object-contain drop-shadow-xl transition-transform hover:scale-105 duration-300"
          />
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">
              Associação de Taekwondo
            </h1>
            <p className="text-muted-foreground font-medium">da Grande Vitória</p>
          </div>
        </div>

        <Card className="border-2 shadow-xl bg-white/95 backdrop-blur">
          <CardHeader className="space-y-1 pb-4 border-b border-slate-100">
            <CardTitle className="text-2xl text-center font-bold text-slate-800">
              Acesso ao Sistema
            </CardTitle>
            <CardDescription className="text-center">
              Escolha o perfil e insira a senha para ir direto ao painel
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleLogin}>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="profile">Perfil de Acesso</Label>
                  <Select value={profile} onValueChange={handleProfileChange}>
                    <SelectTrigger id="profile" className="bg-slate-50 h-11">
                      <SelectValue placeholder="Selecione o seu perfil" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROFILE_OPTIONS.map(({ value, label, icon: Icon }) => (
                        <SelectItem key={value} value={value}>
                          <span className="flex items-center gap-2">
                            <Icon className="h-4 w-4 text-slate-500" />
                            {label}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-slate-50 focus-visible:bg-white"
                  />
                </div>

                {isInternal && (
                  <div className="bg-amber-50 p-3 rounded-md border border-amber-200">
                    <p className="text-xs text-amber-800 font-medium">
                      Acesso restrito e exclusivo para membros da diretoria e Mestra Manoela Feliz.
                    </p>
                  </div>
                )}

                <p className="text-xs text-muted-foreground">
                  Aluno, Professor, Administrativo e Mestra utilizam a mesma senha padrão de acesso
                  definida pela administração. Ao entrar, você vai direto ao painel do perfil.
                </p>
              </div>
            </CardContent>

            <CardFooter className="pt-4 border-t border-slate-100 bg-slate-50/50 rounded-b-xl">
              <Button
                type="submit"
                className="w-full h-12 text-base font-bold bg-indigo-600 hover:bg-indigo-700"
                disabled={isLoading}
              >
                {isLoading ? (
                  'Autenticando...'
                ) : (
                  <>
                    <LogIn className="mr-2 h-5 w-5" /> Entrar no Painel
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
