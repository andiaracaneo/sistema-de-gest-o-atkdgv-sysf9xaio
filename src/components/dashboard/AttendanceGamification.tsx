import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, UserCheck } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export function AttendanceGamification() {
  const { user, recordAttendance } = useAppStore()

  if (!user || !user.gamification) return null

  const handleCheckIn = () => {
    recordAttendance(user.id)
    toast({ title: 'Presença Registrada!', description: '+10 Pontos na sua conta!' })
  }

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg text-blue-900">
          <UserCheck className="w-5 h-5" />
          Registro de Presença
        </CardTitle>
        <CardDescription className="text-blue-800/70">
          Confirme sua presença no treino e ganhe pontos extras.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center py-4">
        <div className="text-4xl font-bold text-blue-600 mb-2">
          {user.gamification.attendanceCount}
        </div>
        <p className="text-sm text-blue-800/70 mb-4 uppercase tracking-wider font-semibold">
          Treinos Registrados
        </p>
        <Button
          onClick={handleCheckIn}
          className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white"
        >
          <CheckCircle2 className="w-5 h-5" /> Marcar Presença Agora
        </Button>
      </CardContent>
    </Card>
  )
}
