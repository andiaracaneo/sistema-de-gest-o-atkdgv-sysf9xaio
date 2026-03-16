import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { AlertCircle } from 'lucide-react'

export default function Index() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const { login } = useAppStore()
  const navigate = useNavigate()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    const res = login(email, password)
    if (res.success) {
      if (res.multiple) {
        navigate('/select-profile', { state: { email } })
      } else {
        navigate('/dashboard')
      }
    } else {
      setErrorMsg(res.error || 'Credenciais inválidas.')
      setTimeout(() => setErrorMsg(''), 4000)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 relative overflow-hidden">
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

        <Card className={`border-0 shadow-xl ${errorMsg ? 'shake border-2 border-red-500' : ''}`}>
          <CardHeader>
            <CardTitle>Acesso ao Sistema</CardTitle>
            <CardDescription>Insira suas credenciais para continuar</CardDescription>
          </CardHeader>
          <CardContent>
            {errorMsg && (
              <div className="mb-4 flex items-start gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                <span className="leading-tight">{errorMsg}</span>
              </div>
            )}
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
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full h-12 text-lg font-medium mt-4 transition-transform hover:scale-[1.02]"
              >
                Entrar
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-600">
              Não tem uma conta?{' '}
              <Link to="/register" className="text-primary font-semibold hover:underline">
                Registre-se agora
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
