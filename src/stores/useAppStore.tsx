import React, { createContext, useContext, useState, ReactNode } from 'react'
import { User, ExamRecord, PaymentRecord, Role } from '../types'
import { toast } from '@/hooks/use-toast'

interface AppState {
  user: User | null
  users: User[]
  exams: ExamRecord[]
  payments: PaymentRecord[]
  login: (email: string) => boolean
  logout: () => void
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
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'aluno@atkdgv.com',
    role: 'student',
    belt: 'Amarela',
    team: 'Equipe Centro',
  },
  {
    id: '2',
    name: 'Maria Souza',
    email: 'aluno2@atkdgv.com',
    role: 'student',
    belt: 'Branca',
    team: 'Equipe Norte',
  },
  { id: '3', name: 'Mestre Carlos', email: 'professor@atkdgv.com', role: 'teacher', belt: 'Preta' },
  { id: '4', name: 'Gestão ATKDGV', email: 'admin@atkdgv.com', role: 'admin' },
]

const mockExams: ExamRecord[] = [
  {
    id: 'e1',
    studentId: '1',
    studentName: 'João Silva',
    currentBelt: 'Amarela',
    targetBelt: 'Verde',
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
  const [users] = useState<User[]>(mockUsers)
  const [exams, setExams] = useState<ExamRecord[]>(mockExams)
  const [payments, setPayments] = useState<PaymentRecord[]>(mockPayments)

  const login = (email: string) => {
    const found = users.find((u) => u.email === email)
    if (found) {
      setUser(found)
      return true
    }
    return false
  }

  const logout = () => setUser(null)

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
        amount: 150, // Mock amount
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

  const submitTheory = (examId: string, score: number) => {
    updateExamStatus(examId, 'theory_done', { theoreticalScore: score })
  }

  const evaluateExam = (
    examId: string,
    practicalScore: number,
    observations: string,
    approved: boolean,
  ) => {
    updateExamStatus(examId, approved ? 'approved' : 'rejected', { practicalScore, observations })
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
        updateExamStatus,
        registerPayment,
        verifyPayment,
        submitTheory,
        evaluateExam,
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
