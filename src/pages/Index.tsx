import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'

export default function Index() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(false)
  const { login } = useAppStore()
  const navigate = useNavigate()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (login(email)) {
      navigate('/dashboard')
    } else {
      setError(true)
      setTimeout(() => setError(false), 500)
    }
  }

  const fillDemo = (demoEmail: string) => setEmail(demoEmail)

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://img.usecurling.com/p/1200/800?q=martial%20arts&color=blue')] bg-cover bg-center mix-blend-multiply"></div>

      <div className="z-10 w-full max-w-md p-4 animate-fade-in-up">
        <div className="flex flex-col items-center mb-8">
          <img
            src="https://img.usecurling.com/i?q=taekwondo&color=blue"
            alt="ATKDGV Logo"
            className="h-32 mb-4 drop-shadow-md"
            crossOrigin="anonymous"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
          <h1 className="text-3xl font-bold text-center text-slate-800 tracking-tight">
            Portal ATKDGV
          </h1>
          <p className="text-slate-600 text-center mt-2">Sistema Integrado de Gestão</p>
        </div>

        <Card className={`border-0 shadow-xl ${error ? 'shake border-2 border-red-500' : ''}`}>
          <CardHeader>
            <CardTitle>Acesso ao Sistema</CardTitle>
            <CardDescription>Insira suas credenciais para continuar</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12"
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Senha</Label>
                  <a href="#" className="text-sm text-primary hover:underline">
                    Esqueci minha senha
                  </a>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-12"
                  defaultValue="123456"
                />
              </div>
              <Button
                type="submit"
                className="w-full h-12 text-lg font-medium mt-4 transition-transform hover:scale-[1.02]"
              >
                Entrar
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col gap-2">
              <p className="text-xs text-muted-foreground text-center mb-2">
                Acesso Rápido (Demonstração):
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-slate-100"
                  onClick={() => fillDemo('aluno@atkdgv.com')}
                >
                  Aluno
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-slate-100"
                  onClick={() => fillDemo('professor@atkdgv.com')}
                >
                  Professor
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-slate-100"
                  onClick={() => fillDemo('admin@atkdgv.com')}
                >
                  Admin
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
