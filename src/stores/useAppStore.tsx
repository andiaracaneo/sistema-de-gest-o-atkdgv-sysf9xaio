import React, { createContext, useContext, useState, ReactNode } from 'react'
import { User, ExamRecord, PaymentRecord, Belt } from '../types'
import { toast } from '@/hooks/use-toast'

interface LoginResult {
  success: boolean
  error?: string
}

interface AppState {
  user: User | null
  users: User[]
  exams: ExamRecord[]
  payments: PaymentRecord[]
  login: (email: string, password?: string) => LoginResult
  logout: () => void
  registerUser: (data: Omit<User, 'id' | 'affiliateCode'>) => boolean
  updateUser: (id: string, updates: Partial<User>) => void
  updateExamStatus: (
    id: string,
    status: ExamRecord['status'],
    updates?: Partial<ExamRecord>,
  ) => void
  registerPayment: (examId: string) => void
  verifyPayment: (paymentId: string) => void
  submitTheory: (examId: string, score: number) => void
  evaluateExam: (
    examId: string,
    practicalScore: number,
    observations: string,
    approved: boolean,
  ) => void
  inviteExam: (studentId: string, targetBelt: Belt) => void
  approveAdmin: (userId: string) => void
  rejectAdmin: (userId: string) => void
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'aluno@atkdgv.com',
    password: '123',
    role: 'student',
    belt: 'Amarela',
    team: 'Equipe Centro',
    affiliateCode: 'ATK-2023-001',
    status: 'active',
    birthDate: '2010-05-15',
    healthInfo: 'Asma crônica. Faz uso de bombinha antes de treinos intensos.',
    emergencyContactName: 'Maria Silva (Mãe)',
    emergencyContactPhone: '(27) 99999-1111',
    documentRgCpfUrl: 'joao_rg_cpf_frente_verso.pdf',
    medicalCertificateUrl: 'joao_atestado_2023.pdf',
  },
  {
    id: '2',
    name: 'Maria Souza',
    email: 'aluno2@atkdgv.com',
    password: '123',
    role: 'student',
    belt: 'Branca',
    team: 'Equipe Norte',
    affiliateCode: 'ATK-2023-002',
    status: 'active',
  },
  {
    id: '3',
    name: 'Mestre Carlos',
    email: 'professor@atkdgv.com',
    password: '123',
    role: 'teacher',
    belt: 'Preta',
    team: 'Equipe Centro',
    affiliateCode: 'ATK-2015-001',
    status: 'active',
  },
  {
    id: '4',
    name: 'Gestão ATKDGV',
    email: 'admin@atkdgv.com',
    password: '123',
    role: 'admin',
    affiliateCode: 'ATK-0000-001',
    status: 'active',
  },
  {
    id: '5',
    name: 'Andiara Caneo',
    email: 'andiaracaneo10@gmail.com',
    password: '123',
    role: 'admin',
    affiliateCode: 'ATK-0000-002',
    status: 'active',
  },
]

const mockExams: ExamRecord[] = [
  {
    id: 'e1',
    studentId: '1',
    studentName: 'João Silva',
    currentBelt: 'Amarela',
    targetBelt: 'Amarela Ponta Verde',
    status: 'invited',
    date: '2023-11-15',
  },
  {
    id: 'e2',
    studentId: '2',
    studentName: 'Maria Souza',
    currentBelt: 'Branca',
    targetBelt: 'Amarela',
    status: 'theory_done',
    date: '2023-11-10',
    theoreticalScore: 85,
  },
]

const mockPayments: PaymentRecord[] = [
  {
    id: 'p1',
    examId: 'e2',
    studentName: 'Maria Souza',
    amount: 150,
    status: 'verified',
    date: '2023-11-05',
  },
]

const AppContext = createContext<AppState | undefined>(undefined)

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [exams, setExams] = useState<ExamRecord[]>(mockExams)
  const [payments, setPayments] = useState<PaymentRecord[]>(mockPayments)

  const login = (email: string, password?: string): LoginResult => {
    const found = users.find((u) => u.email === email && (!password || u.password === password))
    if (found) {
      if (found.status === 'pending')
        return {
          success: false,
          error: 'Sua conta administrativa aguarda aprovação manual do gestor.',
        }
      if (found.status === 'rejected')
        return { success: false, error: 'Sua solicitação de conta foi recusada pelo gestor.' }
      setUser(found)
      return { success: true }
    }
    return { success: false, error: 'Credenciais inválidas.' }
  }

  const logout = () => setUser(null)

  const registerUser = (data: Omit<User, 'id' | 'affiliateCode'>) => {
    if (users.find((u) => u.email === data.email)) return false
    const newId = String(Date.now())
    const year = new Date().getFullYear()
    const affiliateCode = `ATK-${year}-${String(users.length + 1).padStart(3, '0')}`
    const isPendingAdmin = data.role === 'admin'
    const newUser: User = {
      ...data,
      id: newId,
      affiliateCode,
      status: isPendingAdmin ? 'pending' : 'active',
    }

    setUsers((prev) => [...prev, newUser])
    if (isPendingAdmin) {
      toast({
        title: 'Notificação do Sistema',
        description:
          'E-mail de notificação enviado para andiaracaneo10@gmail.com. Aguarde a aprovação.',
        duration: 6000,
      })
      return true
    }
    setUser(newUser)
    return true
  }

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)))
    setUser((prev) => (prev?.id === id ? { ...prev, ...updates } : prev))
  }

  const updateExamStatus = (
    id: string,
    status: ExamRecord['status'],
    updates?: Partial<ExamRecord>,
  ) => {
    setExams((prev) => prev.map((e) => (e.id === id ? { ...e, status, ...updates } : e)))
  }

  const registerPayment = (examId: string) => {
    const exam = exams.find((e) => e.id === examId)
    if (!exam) return
    updateExamStatus(examId, 'pending_payment')
    setPayments((prev) => [
      ...prev,
      {
        id: `p${Date.now()}`,
        examId,
        studentName: exam.studentName,
        amount: 150,
        status: 'pending',
        date: new Date().toISOString(),
      },
    ])
    toast({ title: 'Comprovante enviado', description: 'Aguardando verificação do financeiro.' })
  }

  const verifyPayment = (paymentId: string) => {
    setPayments((prev) =>
      prev.map((p) => {
        if (p.id === paymentId) {
          updateExamStatus(p.examId, 'registered')
          return { ...p, status: 'verified' }
        }
        return p
      }),
    )
    toast({
      title: 'Pagamento verificado',
      description: 'O aluno agora pode realizar a prova teórica.',
    })
  }

  const submitTheory = (examId: string, score: number) =>
    updateExamStatus(examId, 'theory_done', { theoreticalScore: score })
  const evaluateExam = (
    examId: string,
    practicalScore: number,
    observations: string,
    approved: boolean,
  ) =>
    updateExamStatus(examId, approved ? 'approved' : 'rejected', { practicalScore, observations })

  const inviteExam = (studentId: string, targetBelt: Belt) => {
    const student = users.find((u) => u.id === studentId)
    if (!student) return
    setExams((prev) => [
      ...prev,
      {
        id: `e${Date.now()}`,
        studentId,
        studentName: student.name,
        currentBelt: student.belt || 'Branca',
        targetBelt,
        status: 'invited',
        date: new Date().toISOString(),
      },
    ])
  }

  const approveAdmin = (userId: string) => {
    updateUser(userId, { status: 'active' })
    toast({
      title: 'Acesso Liberado',
      description: 'O usuário administrativo agora tem acesso à plataforma.',
    })
  }

  const rejectAdmin = (userId: string) => {
    updateUser(userId, { status: 'rejected' })
    toast({
      title: 'Acesso Recusado',
      description: 'A solicitação foi rejeitada.',
      variant: 'destructive',
    })
  }

  return React.createElement(
    AppContext.Provider,
    {
      value: {
        user,
        users,
        exams,
        payments,
        login,
        logout,
        registerUser,
        updateUser,
        updateExamStatus,
        registerPayment,
        verifyPayment,
        submitTheory,
        evaluateExam,
        inviteExam,
        approveAdmin,
        rejectAdmin,
      },
    },
    children,
  )
}

export const useAppStore = () => {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppStore must be used within AppProvider')
  return context
}
