import React, { createContext, useContext, useState, ReactNode } from 'react'
import { User, ExamRecord, PaymentRecord, Belt, Message, ChatContext } from '../types'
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
  messages: Message[]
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
  sendMessage: (senderId: string, receiverId: string, content: string, context: ChatContext) => void
  markMessagesAsRead: (senderId: string, receiverId: string) => void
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
    healthInfo: 'Asma crônica. Faz uso de bombinha antes de treinos.',
    medicalCertificateUrl: 'joao_atestado_2023.pdf',
    medicalCertificateExpirationDate: new Date(Date.now() + 15 * 86400000).toISOString(),
    termsAccepted: true,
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
    medicalCertificateUrl: 'maria_atestado_2022.pdf',
    medicalCertificateExpirationDate: new Date(Date.now() - 5 * 86400000).toISOString(),
    termsAccepted: true,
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
]

const mockMessages: Message[] = [
  {
    id: 'm1',
    senderId: '1',
    receiverId: '3',
    content: 'Professor, o exame será no próximo sábado?',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    context: 'Exames de Faixa',
    read: false,
  },
]

const AppContext = createContext<AppState | undefined>(undefined)

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [exams, setExams] = useState<ExamRecord[]>([])
  const [payments, setPayments] = useState<PaymentRecord[]>([])
  const [messages, setMessages] = useState<Message[]>(mockMessages)

  const login = (email: string, password?: string): LoginResult => {
    const found = users.find((u) => u.email === email && (!password || u.password === password))
    if (!found) return { success: false, error: 'Credenciais inválidas.' }
    if (found.status === 'pending') return { success: false, error: 'Aguarde a aprovação.' }
    if (found.status === 'rejected') return { success: false, error: 'Solicitação recusada.' }
    setUser(found)
    return { success: true }
  }

  const registerUser = (data: Omit<User, 'id' | 'affiliateCode'>) => {
    if (users.find((u) => u.email === data.email)) return false
    const affiliateCode = `ATK-${new Date().getFullYear()}-${String(users.length + 1).padStart(3, '0')}`
    const isPendingAdmin = data.role === 'admin'
    const newUser: User = {
      ...data,
      id: String(Date.now()),
      affiliateCode,
      status: isPendingAdmin ? 'pending' : 'active',
    }
    setUsers((prev) => [...prev, newUser])
    if (isPendingAdmin)
      toast({ title: 'Notificação do Sistema', description: 'Aguarde aprovação.', duration: 6000 })
    else setUser(newUser)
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
  ) => setExams((prev) => prev.map((e) => (e.id === id ? { ...e, status, ...updates } : e)))
  const registerPayment = (examId: string) => {
    /* simplified */
  }
  const verifyPayment = (paymentId: string) => {
    /* simplified */
  }
  const submitTheory = (examId: string, score: number) =>
    updateExamStatus(examId, 'theory_done', { theoreticalScore: score })
  const evaluateExam = (examId: string, practicalScore: number, obs: string, approved: boolean) =>
    updateExamStatus(examId, approved ? 'approved' : 'rejected', {
      practicalScore,
      observations: obs,
    })
  const inviteExam = (studentId: string, targetBelt: Belt) => {
    /* simplified */
  }
  const approveAdmin = (userId: string) => updateUser(userId, { status: 'active' })
  const rejectAdmin = (userId: string) => updateUser(userId, { status: 'rejected' })

  const sendMessage = (
    senderId: string,
    receiverId: string,
    content: string,
    context: ChatContext,
  ) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `m${Date.now()}`,
        senderId,
        receiverId,
        content,
        timestamp: new Date().toISOString(),
        context,
        read: false,
      },
    ])
  }

  const markMessagesAsRead = (senderId: string, receiverId: string) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.senderId === senderId && m.receiverId === receiverId ? { ...m, read: true } : m,
      ),
    )
  }

  return React.createElement(
    AppContext.Provider,
    {
      value: {
        user,
        users,
        exams,
        payments,
        messages,
        login,
        logout: () => setUser(null),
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
        sendMessage,
        markMessagesAsRead,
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
