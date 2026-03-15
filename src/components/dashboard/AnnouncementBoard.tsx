import { useAppStore } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Megaphone, Calendar, Clock, AlertTriangle } from 'lucide-react'

export function AnnouncementBoard() {
  const { announcements } = useAppStore()

  const getIcon = (cat: string) => {
    if (cat === 'Event') return <Calendar className="w-4 h-4" />
    if (cat === 'Schedule Change') return <Clock className="w-4 h-4" />
    if (cat === 'Holiday') return <AlertTriangle className="w-4 h-4" />
    return <Megaphone className="w-4 h-4" />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Megaphone className="w-5 h-5 text-primary" />
          Mural de Avisos
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
        {announcements.map((a) => (
          <div key={a.id} className="border-l-4 border-primary bg-slate-50 p-3 rounded-r-md">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-semibold text-slate-800 text-sm">{a.title}</h4>
              <Badge variant="outline" className="flex items-center gap-1 text-[10px]">
                {getIcon(a.category)} {a.category}
              </Badge>
            </div>
            <p className="text-sm text-slate-600 mt-1">{a.description}</p>
            <span className="text-[10px] text-muted-foreground mt-2 block">
              {new Date(a.date).toLocaleDateString()}
            </span>
          </div>
        ))}
        {announcements.length === 0 && (
          <div className="text-sm text-muted-foreground text-center py-4">
            Nenhum aviso no momento.
          </div>
        )}
      </CardContent>
    </Card>
  )
}
