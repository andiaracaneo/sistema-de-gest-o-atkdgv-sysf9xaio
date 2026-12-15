import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { Users as UsersIcon, ChevronRight, LayoutDashboard } from 'lucide-react'
import { EvaluationArea } from '@/types'

export default function FamilyDashboard() {
  const { user, users, login, systemPassword } = useAppStore()
  const navigate = useNavigate()

  if (!user) return null

  // Painel familiar agrupa alunos pelo e-mail compartilhado; contas sem e-mail não formam família.
  const familyMembers = user.email
    ? users.filter((u) => u.email === user.email && u.role === 'student')
    : []

  if (familyMembers.length <= 1) {
    return (
      <div className="p-8 text-center flex flex-col items-center justify-center min-h-[400px]">
        <UsersIcon className="w-16 h-16 text-slate-300 mb-4" />
        <h2 className="text-xl font-bold text-slate-700">Acesso Restrito</h2>
        <p className="text-muted-foreground mt-2 max-w-md">
          O Painel Familiar está disponível apenas para contas (responsáveis) com múltiplos perfis
          de alunos vinculados ao mesmo e-mail.
        </p>
        <Button variant="outline" className="mt-6 gap-2" onClick={() => navigate('/dashboard')}>
          <LayoutDashboard className="w-4 h-4" /> Voltar ao Início
        </Button>
      </div>
    )
  }

  const handleAccessProfile = () => {
    login('student', systemPassword)
    navigate('/dashboard')
  }

  const allAreas: EvaluationArea[] = ['Poomsae', 'Chute', 'Defesa', 'Sambô', 'Geral']

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3">
        <UsersIcon className="w-8 h-8 text-primary" />
        <h2 className="text-2xl font-bold tracking-tight">Visão Familiar</h2>
      </div>
      <p className="text-muted-foreground">
        Acompanhe de forma unificada o progresso, exames e avaliações de todos os alunos sob sua
        responsabilidade.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {familyMembers.map((member) => {
          const completed = allAreas.filter((a) => member.gamification?.evaluations[a]).length
          const progress = (completed / 5) * 100

          return (
            <Card
              key={member.id}
              className={`overflow-hidden transition-all hover:shadow-md ${user.id === member.id ? 'border-primary ring-1 ring-primary/20' : ''}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16 border-2 border-slate-100">
                      <AvatarImage
                        src={
                          member.avatar ||
                          `https://img.usecurling.com/ppl/thumbnail?seed=${member.id}`
                        }
                      />
                      <AvatarFallback>{member.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{member.name}</h3>
                      <div className="text-sm text-muted-foreground flex flex-wrap gap-2 items-center mt-1.5">
                        <span className="bg-slate-100 px-2 py-0.5 rounded text-xs font-medium text-slate-700 border border-slate-200">
                          {member.belt}
                        </span>
                        <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                          Nível {member.gamification?.level || 1}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-slate-600">Áreas para Nova Faixa</span>
                    <span className="text-primary">{completed} / 5</span>
                  </div>
                  <Progress value={progress} className="h-2 bg-slate-100 [&>div]:bg-primary" />
                </div>

                <Button
                  className="w-full mt-6 gap-2"
                  variant={user.id === member.id ? 'secondary' : 'default'}
                  onClick={handleAccessProfile}
                  disabled={user.id === member.id}
                >
                  {user.id === member.id ? 'Perfil Ativo' : 'Acessar Perfil Completo'}
                  {user.id !== member.id && <ChevronRight className="w-4 h-4" />}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
