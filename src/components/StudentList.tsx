import { useState } from 'react'
import { User } from '@/types'
import { useAppStore } from '@/stores/useAppStore'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { FileDown, HeartPulse, FileText, UploadCloud, MessageSquare, Award } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { toast } from '@/hooks/use-toast'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { getCertificateStatus } from './dashboard/DashboardUtils'
import { cn } from '@/lib/utils'
import { ChatDialog } from './ChatDialog'
import { StudentEvaluationDialog } from './StudentEvaluationDialog'

interface StudentListProps {
  students: User[]
  title?: string
}

export function StudentList({ students, title = 'Lista de Alunos' }: StudentListProps) {
  const { messages, user: currentUser } = useAppStore()
  const [chatUser, setChatUser] = useState<User | null>(null)
  const [evalUser, setEvalUser] = useState<User | null>(null)

  const exportCSV = () => {
    toast({ title: 'Download Iniciado' })
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2 flex-wrap gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>
            Visualize o histórico, atestados e comunique-se com os alunos.
          </CardDescription>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={exportCSV}>
            <FileDown className="w-4 h-4 mr-2" /> Excel
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border bg-white overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead>Nome e Filiado</TableHead>
                <TableHead>Faixa</TableHead>
                <TableHead className="text-center">Atestado</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-6 text-muted-foreground">
                    Nenhum aluno encontrado.
                  </TableCell>
                </TableRow>
              ) : (
                students.map((student) => {
                  const certStatus = getCertificateStatus(student.medicalCertificateExpirationDate)
                  const unreadCount = currentUser
                    ? messages.filter(
                        (m) =>
                          m.senderId === student.id && m.receiverId === currentUser.id && !m.read,
                      ).length
                    : 0
                  return (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">
                        {student.name}
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {student.affiliateCode}
                        </div>
                      </TableCell>
                      <TableCell>{student.belt}</TableCell>
                      <TableCell className="text-center">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div
                              className={cn(
                                'text-xs px-2 py-1 rounded cursor-help font-medium inline-block',
                                certStatus.bg,
                                certStatus.color,
                              )}
                            >
                              {certStatus.label}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            Expira em:{' '}
                            {student.medicalCertificateExpirationDate
                              ? new Date(
                                  student.medicalCertificateExpirationDate,
                                ).toLocaleDateString()
                              : 'N/A'}
                          </TooltipContent>
                        </Tooltip>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                            onClick={() => setEvalUser(student)}
                          >
                            <Award className="w-4 h-4 mr-1" /> Avaliar
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setChatUser(student)}
                            className="relative h-8"
                          >
                            <MessageSquare className="w-4 h-4 mr-1" /> Chat
                            {unreadCount > 0 && (
                              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                {unreadCount}
                              </span>
                            )}
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8">
                                <UploadCloud className="w-4 h-4 mr-1" /> Docs
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Documentos e Saúde</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4 pt-4">
                                {student.healthInfo && (
                                  <div className="p-3 border rounded-md bg-red-50 text-red-700 text-sm flex gap-2 items-start">
                                    <HeartPulse className="w-4 h-4 mt-0.5" />{' '}
                                    <p>{student.healthInfo}</p>
                                  </div>
                                )}
                                <div>
                                  <p className="font-semibold text-sm mb-2 text-slate-700">
                                    Atestado Médico
                                  </p>
                                  {student.medicalCertificateUrl ? (
                                    <div className="p-3 border rounded-md bg-green-50 text-green-700 text-sm flex items-center gap-2">
                                      <FileText className="w-4 h-4" />{' '}
                                      {student.medicalCertificateUrl}
                                    </div>
                                  ) : (
                                    <p className="text-sm text-muted-foreground italic">
                                      Nenhum atestado enviado
                                    </p>
                                  )}
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>
        <ChatDialog
          open={!!chatUser}
          onOpenChange={(o) => !o && setChatUser(null)}
          otherUser={chatUser}
        />
        <StudentEvaluationDialog user={evalUser} onClose={() => setEvalUser(null)} />
      </CardContent>
    </Card>
  )
}
