import { useLocation, useNavigate, Navigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { toast } from '@/hooks/use-toast'

export default function SelectProfile() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { users, loginWithId, user, logout } = useAppStore()

  // Contas vindas do login por perfil; sem lista, mostra apenas a sessão atual.
  const accountIds: string[] | undefined = state?.accountIds
  const accounts = accountIds ? users.filter((u) => accountIds.includes(u.id)) : user ? [user] : []

  if (accounts.length === 0) {
    return <Navigate to="/" replace />
  }

  if (accounts.length === 1 && !user) {
    loginWithId(accounts[0].id)
    return <Navigate to="/dashboard" replace />
  }

  const handleSelect = (id: string) => {
    const res = loginWithId(id)
    if (res.success) {
      navigate('/dashboard')
    } else {
      toast({
        title: 'Acesso Restrito',
        description: res.error || 'Não foi possível acessar o perfil.',
        variant: 'destructive',
      })
    }
  }

  const handleBack = () => {
    if (user) {
      navigate('/dashboard')
    } else {
      navigate('/')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 relative overflow-hidden py-10">
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://img.usecurling.com/p/1200/800?q=martial%20arts&color=blue')] bg-cover bg-center mix-blend-multiply"></div>

      <div className="z-10 w-full max-w-4xl p-4 animate-fade-in-up">
        <div className="flex flex-col items-center mb-10">
          <img
            src="https://img.usecurling.com/i?q=taekwondo&color=blue"
            alt="ATKDGV Logo"
            className="h-24 mb-4 drop-shadow-md"
            crossOrigin="anonymous"
          />
          <h1 className="text-3xl font-bold text-center text-slate-800 tracking-tight">
            Selecionar Perfil
          </h1>
          <p className="text-slate-600 text-center mt-2">
            Selecione qual conta você deseja acessar
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {accounts.map((acc) => (
            <Card
              key={acc.id}
              className={`cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg ${
                user?.id === acc.id
                  ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                  : 'hover:border-primary/50'
              }`}
              onClick={() => handleSelect(acc.id)}
            >
              <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                <Avatar className="h-24 w-24 border-4 border-white shadow-sm">
                  <AvatarImage
                    src={acc.avatar || `https://img.usecurling.com/ppl/thumbnail?seed=${acc.id}`}
                  />
                  <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                    {acc.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2 w-full">
                  <h3 className="font-bold text-lg leading-tight line-clamp-2" title={acc.name}>
                    {acc.name}
                  </h3>
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    <Badge variant="secondary" className="text-[10px]">
                      {acc.role === 'student'
                        ? 'Aluno'
                        : acc.role === 'teacher'
                          ? 'Professor'
                          : 'Gestor'}
                    </Badge>
                    {acc.belt && (
                      <Badge variant="outline" className="text-[10px]">
                        {acc.belt}
                      </Badge>
                    )}
                    {user?.id === acc.id && (
                      <Badge className="bg-green-500 text-white border-green-500 text-[10px]">
                        Sessão Atual
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <Button variant="outline" onClick={handleBack} className="min-w-[120px]">
            Voltar
          </Button>
          {user && (
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              Sair do Sistema
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
