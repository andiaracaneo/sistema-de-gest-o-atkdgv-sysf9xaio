import React, { createContext, useContext, useState, ReactNode } from 'react'
import {
  User,
  ExamRecord,
  PaymentRecord,
  Belt,
  Message,
  ChatContext,
  Announcement,
  EvaluationArea,
  GamificationData,
  Battle,
  CriterionEvaluation,
  Memory,
  TechnicalGuide,
  EvaluationCategory,
} from '../types'
import { toast } from '@/hooks/use-toast'

// Senha padrão universal: válida para TODOS os perfis de acesso
// (Aluno, Professor, Administrativo e Mestra). Pode ser alterada pelo
// painel administrativo e persiste no localStorage.
const DEFAULT_SYSTEM_PASSWORD = 'Impulsionamento2026'
const SYSTEM_PASSWORD_KEY = 'atkdgv_system_password'

const loadSystemPassword = (): string => {
  try {
    return localStorage.getItem(SYSTEM_PASSWORD_KEY) || DEFAULT_SYSTEM_PASSWORD
  } catch {
    return DEFAULT_SYSTEM_PASSWORD
  }
}

const saveSystemPassword = (password: string) => {
  try {
    localStorage.setItem(SYSTEM_PASSWORD_KEY, password)
  } catch {
    // localStorage indisponível: a senha vale apenas para a sessão atual
  }
}

interface LoginResult {
  success: boolean
  error?: string
  multiple?: boolean
  accounts?: User[]
}

interface AppState {
  user: User | null
  users: User[]
  exams: ExamRecord[]
  payments: PaymentRecord[]
  messages: Message[]
  announcements: Announcement[]
  battles: Battle[]
  instructors: string[]
  technicalGuides: TechnicalGuide[]
  addInstructor: (name: string) => void
  removeInstructor: (name: string) => void
  addTechnicalGuide: (guide: Omit<TechnicalGuide, 'id'>) => void
  login: (profile: string, password?: string) => LoginResult
  loginWithId: (id: string) => LoginResult
  logout: () => void
  registerUser: (data: Omit<User, 'id' | 'affiliateCode'>) => boolean
  updateUser: (id: string, updates: Partial<User>) => void
  systemPassword: string
  updateSystemPassword: (newPassword: string) => void
  updateExamStatus: (
    id: string,
    status: ExamRecord['status'],
    updates?: Partial<ExamRecord>,
  ) => void
  requestExam: (studentId: string, currentBelt: Belt, targetBelt: Belt) => void
  registerPayment: (examId: string) => void
  verifyPayment: (paymentId: string) => void
  rejectPayment: (paymentId: string) => void
  submitTheory: (examId: string, score: number, answers?: Record<number, any>) => void
  evaluateExam: (
    examId: string,
    practicalScore: number,
    observations: string,
    approved: boolean,
    criteriaDetails?: Record<string, CriterionEvaluation>,
  ) => void
  startArenaEvaluation: (
    studentId: string,
    currentBelt: Belt,
    targetBelt: Belt,
    mentorName: string,
  ) => string
  evaluateExamArenaItem: (
    examId: string,
    category: EvaluationCategory,
    score: number,
    comment: string,
    mentorName: string,
  ) => void
  finishArenaEvaluation: (examId: string) => void
  authorizeForExam: (examId: string) => void
  masterEvaluateExam: (
    examId: string,
    criteriaDetails: Record<string, CriterionEvaluation>,
    approved: boolean,
  ) => void
  bulkApproveExams: (examIds: string[]) => void
  inviteExam: (studentId: string, targetBelt: Belt) => void
  approveAdmin: (userId: string) => void
  rejectAdmin: (userId: string) => void
  sendMessage: (senderId: string, receiverId: string, content: string, context: ChatContext) => void
  markMessagesAsRead: (senderId: string, receiverId: string) => void
  completeEvaluation: (userId: string, area: EvaluationArea) => void
  answerQuiz: (userId: string, correct: boolean, questionId: number) => void
  answerKidsQuiz: (userId: string, date: string, points: number) => void
  createBattle: (challengerId: string, opponentId: string) => void
  acceptBattle: (battleId: string) => void
  submitBattleScore: (battleId: string, userId: string, score: number) => void
  addMemory: (userId: string, memory: Omit<Memory, 'id'>) => void
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'aluno@atkdgv.com',
    password: '123',
    role: 'student',
    belt: 'Amarela',
    team: 'Centro Educacional Agostiniano (Centro, Vitória)',
    mentor: 'Mestra Manuela Feliz',
    affiliateCode: 'ATK-2023-001',
    status: 'active',
    birthDate: '2010-05-15',
    healthInfo: 'Asma crônica. Faz uso de bombinha antes de treinos.',
    medicalCertificateUrl: 'joao_atestado_2023.pdf',
    medicalCertificateExpirationDate: new Date(Date.now() + 15 * 86400000).toISOString(),
    imageTermsAccepted: true,
    createdAt: '2025-06-01T10:00:00Z',
    gamification: {
      points: 150,
      level: 1,
      badges: ['Iniciante'],
      evaluations: { Poomsae: new Date().toISOString() },
      quizStreak: 0,
      incorrectQuizzes: [],
    },
    notificationPreferences: { progressUpdates: true, evaluationStatus: true },
    memories: [],
  },
  {
    id: '6',
    name: 'Pedro Silva (Irmão)',
    email: 'aluno@atkdgv.com',
    password: '123',
    role: 'student',
    belt: 'Branca',
    team: 'Centro Educacional Agostiniano (Centro, Vitória)',
    mentor: 'Mestra Manuela Feliz',
    affiliateCode: 'ATK-2023-006',
    status: 'active',
    birthDate: '2012-08-20',
    imageTermsAccepted: true,
    createdAt: '2025-06-02T10:00:00Z',
    gamification: {
      points: 50,
      level: 1,
      badges: [],
      evaluations: {},
      quizStreak: 0,
      incorrectQuizzes: [],
    },
  },
  {
    id: '8',
    name: 'Lucas Lima',
    email: 'lucas@atkdgv.com',
    password: '123',
    role: 'student',
    belt: 'Branca',
    team: 'WS Taekwondo (Santo Antônio, Vitória)',
    mentor: 'Mestra Manuela Feliz',
    affiliateCode: 'ATK-2024-012',
    status: 'active',
    imageTermsAccepted: true,
    createdAt: '2025-06-05T10:00:00Z',
    gamification: {
      points: 20,
      level: 1,
      badges: [],
      evaluations: {},
      quizStreak: 0,
      incorrectQuizzes: [],
    },
  },
  {
    id: '2',
    name: 'Maria Souza',
    email: 'aluno2@atkdgv.com',
    password: '123',
    role: 'student',
    belt: 'Kids Branca',
    team: 'Manuela Feliz - Academia de Taekwondo (Centro, Vitória)',
    mentor: 'Mestra Manuela Feliz',
    affiliateCode: 'ATK-2023-002',
    status: 'active',
    birthDate: '2018-03-10',
    medicalCertificateUrl: 'maria_atestado_2022.pdf',
    medicalCertificateExpirationDate: new Date(Date.now() - 5 * 86400000).toISOString(),
    imageTermsAccepted: true,
    createdAt: '2025-06-03T10:00:00Z',
    gamification: {
      points: 250,
      level: 1,
      badges: ['Estudiosa'],
      evaluations: {},
      quizStreak: 2,
      incorrectQuizzes: [],
    },
  },
  {
    id: '9',
    name: 'Sofia Santos',
    email: 'sofia@atkdgv.com',
    password: '123',
    role: 'student',
    belt: 'Kids Branca',
    team: 'CT Pantera Negra (Jardim Carapina, Serra)',
    mentor: 'Prof. João Coutinho',
    affiliateCode: 'ATK-2024-018',
    status: 'active',
    birthDate: '2019-11-22',
    imageTermsAccepted: true,
    createdAt: '2025-06-04T10:00:00Z',
    gamification: {
      points: 10,
      level: 1,
      badges: [],
      evaluations: {},
      quizStreak: 0,
      incorrectQuizzes: [],
    },
  },
  {
    id: '5',
    name: 'Pedro Costa',
    email: 'aluno3@atkdgv.com',
    password: '123',
    role: 'student',
    belt: 'Verde',
    team: 'Espaço Combate (Presidente Médici, Cariacica)',
    mentor: 'Prof. Mateus Frinhani',
    affiliateCode: 'ATK-2022-015',
    status: 'active',
    birthDate: '2008-07-30',
    imageTermsAccepted: true,
    createdAt: '2025-06-05T10:00:00Z',
    gamification: {
      points: 580,
      level: 2,
      badges: ['Mestre do Quiz', 'Veterano'],
      evaluations: { Poomsae: new Date().toISOString(), Chute: new Date().toISOString() },
      quizStreak: 0,
      incorrectQuizzes: [],
    },
  },
  {
    id: '3',
    name: 'Mestre Carlos',
    email: 'professor@atkdgv.com',
    password: '123',
    role: 'teacher',
    belt: 'Preta',
    team: 'Centro Educacional Agostiniano (Centro, Vitória)',
    affiliateCode: 'ATK-2015-001',
    status: 'active',
    createdAt: '2020-01-01T10:00:00Z',
  },
  {
    id: '4',
    name: 'Gestão ATKDGV',
    email: 'admin@atkdgv.com',
    password: 'Impulsionamento2026',
    role: 'admin',
    affiliateCode: 'ATK-0000-001',
    status: 'active',
    createdAt: '2020-01-01T10:00:00Z',
  },
  {
    id: '7',
    name: 'Mestra Manuela Feliz',
    email: 'manuela@atkdgv.com',
    password: 'Impulsionamento2026',
    role: 'master',
    belt: 'Preta',
    team: 'Direção',
    affiliateCode: 'ATK-M-001',
    status: 'active',
    createdAt: '2020-01-01T10:00:00Z',
  },
]

const AppContext = createContext<AppState | undefined>(undefined)

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [systemPassword, setSystemPassword] = useState<string>(loadSystemPassword)
  const [payments, setPayments] = useState<PaymentRecord[]>([
    {
      id: 'p1',
      examId: 'e2',
      studentName: 'Maria Souza',
      amount: 150,
      status: 'pending',
      date: new Date().toISOString(),
    },
  ])
  const [messages, setMessages] = useState<Message[]>([])
  const [battles, setBattles] = useState<Battle[]>([])

  const [instructors, setInstructors] = useState<string[]>([
    'Mestra Manuela Feliz',
    'Mestre Weverson Silva',
    'Prof. Lucas Reboli',
    'Prof. Cálita Bicalho',
    'Prof. Andreza Lube',
    'Prof. João Coutinho',
    'Prof. Mateus Frinhani',
    'Prof. Nicolas Magalhães',
    'Instrutora Emilly dos Santos',
    'Prof. Thiago Silva',
  ])

  const [technicalGuides, setTechnicalGuides] = useState<TechnicalGuide[]>([
    {
      id: 'g1',
      title: 'Taegeuk Il Jang (1º Poomsae)',
      description:
        'Representa o céu e o universo (Keon). Foco em bases fundamentais: Ap Seogi e Ap Kubi. O movimento é o princípio da criação de todas as coisas.',
      category: 'Poomsae',
      type: 'video',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      thumb: 'https://img.usecurling.com/p/600/400?q=taekwondo%20forms&color=blue',
    },
    {
      id: 'g2',
      title: 'Ap Chagi (Chute Frontal)',
      description:
        'Chute frontal básico e essencial. Deve atingir o alvo com a parte da frente da planta do pé (Ap Chuk).',
      category: 'Luta',
      type: 'video',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      thumb: 'https://img.usecurling.com/p/600/400?q=front%20kick',
    },
    {
      id: 'g3',
      title: 'Apostila de Defesa Pessoal Básica',
      description:
        'Guia em PDF com as principais técnicas de imobilização e escapes ensinados nas faixas coloridas.',
      category: 'Defesa Pessoal',
      type: 'pdf',
      url: '#',
    },
  ])

  const [exams, setExams] = useState<ExamRecord[]>([
    {
      id: 'e1',
      studentId: '1',
      studentName: 'João Silva',
      currentBelt: 'Amarela',
      targetBelt: 'Amarela Ponta Verde',
      status: 'authorized_for_payment',
      date: '2025-06-29',
      createdAt: '2025-06-01T10:00:00Z',
    },
    {
      id: 'e2',
      studentId: '2',
      studentName: 'Maria Souza',
      currentBelt: 'Kids Branca',
      targetBelt: 'Kids Amarela',
      status: 'payment_under_review',
      date: '2025-06-29',
      createdAt: '2025-06-01T10:00:00Z',
    },
    {
      id: 'e3',
      studentId: '5',
      studentName: 'Pedro Costa',
      currentBelt: 'Verde',
      targetBelt: 'Verde Ponta Azul',
      status: 'theory_unlocked',
      date: '2025-06-29',
      createdAt: '2025-06-01T10:00:00Z',
    },
    {
      id: 'e4',
      studentId: '8',
      studentName: 'Lucas Lima',
      currentBelt: 'Branca',
      targetBelt: 'Amarela',
      status: 'theory_done',
      date: '2025-06-29',
      theoreticalScore: 85,
      theoreticalAnswers: { 1: 2, 2: 0, 3: 0, 4: 2, 5: 0, 6: 2 },
      createdAt: '2025-06-01T10:00:00Z',
    },
    {
      id: 'e5',
      studentId: '1',
      studentName: 'João Silva',
      currentBelt: 'Branca',
      targetBelt: 'Amarela',
      status: 'approved',
      date: '2024-12-10',
      theoreticalScore: 90,
      practicalScore: 8,
      criteriaDetails: {
        'Técnica Geral': { score: 8, comment: 'Bom progresso' },
      },
      createdAt: '2024-11-01T10:00:00Z',
    },
  ])

  const [announcements] = useState<Announcement[]>([
    {
      id: '1',
      title: '2º Exame de Graduação 2025',
      description:
        'As inscrições para o 2º Exame de Graduação de 2025 estão abertas! Verifique seu painel.',
      category: 'Event',
      date: new Date().toISOString(),
    },
  ])

  const addInstructor = (name: string) => setInstructors((prev) => [...prev, name])
  const removeInstructor = (name: string) =>
    setInstructors((prev) => prev.filter((i) => i !== name))

  const addTechnicalGuide = (guide: Omit<TechnicalGuide, 'id'>) =>
    setTechnicalGuides((prev) => [...prev, { ...guide, id: `g${Date.now()}` }])

  // Login sem e-mail: perfil (Aluno, Professor, Administrativo, Mestra) + senha.
  // A senha padrão universal vale para qualquer conta do perfil; a senha individual
  // escolhida no cadastro também continua válida para a própria conta.
  const login = (profile: string, password?: string): LoginResult => {
    if (!password) return { success: false, error: 'Credenciais inválidas.' }
    const foundUsers = users.filter(
      (u) => u.role === profile && (u.password === password || password === systemPassword),
    )
    if (foundUsers.length === 0) return { success: false, error: 'Credenciais inválidas.' }
    const activeOrPending = foundUsers.filter((u) => u.status !== 'rejected')
    if (activeOrPending.length === 0) return { success: false, error: 'Solicitação recusada.' }
    if (foundUsers.length > 1) return { success: true, multiple: true, accounts: foundUsers }
    const found = foundUsers[0]
    if (found.status === 'pending') return { success: false, error: 'Aguarde a aprovação.' }
    setUser(found)
    return { success: true }
  }

  const loginWithId = (id: string): LoginResult => {
    const found = users.find((u) => u.id === id)
    if (!found) return { success: false, error: 'Usuário não encontrado.' }
    if (found.status === 'pending') return { success: false, error: 'Aguarde a aprovação.' }
    if (found.status === 'rejected') return { success: false, error: 'Solicitação recusada.' }
    setUser(found)
    return { success: true }
  }

  const registerUser = (data: Omit<User, 'id' | 'affiliateCode'>) => {
    const isDuplicate = users.some(
      (u) =>
        u.name.trim().toLowerCase() === data.name.trim().toLowerCase() &&
        u.role === data.role &&
        !!data.cpf &&
        u.cpf === data.cpf,
    )
    if (isDuplicate) return false

    const affiliateCode = `ATK-${new Date().getFullYear()}-${String(users.length + 1).padStart(3, '0')}`
    const isPendingAdmin = data.role === 'admin' || data.role === 'master'
    const finalStatus = data.status || (isPendingAdmin ? 'pending' : 'active')

    const newUser: User = {
      ...data,
      id: String(Date.now()),
      affiliateCode,
      status: finalStatus,
      createdAt: new Date().toISOString(),
      notificationPreferences: { progressUpdates: true, evaluationStatus: true },
      gamification: {
        points: 0,
        level: 1,
        badges: [],
        evaluations: {},
        quizStreak: 0,
        incorrectQuizzes: [],
      },
    }
    setUsers((prev) => [...prev, newUser])
    if (finalStatus === 'pending')
      toast({ title: 'Notificação do Sistema', description: 'Aguarde aprovação.', duration: 6000 })
    else setUser(newUser)
    return true
  }

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)))
    setUser((prev) => (prev?.id === id ? { ...prev, ...updates } : prev))
  }

  // Altera a senha padrão universal: vale imediatamente para TODOS os perfis
  // (Aluno, Professor, Administrativo e Mestra) e persiste no localStorage.
  const updateSystemPassword = (newPassword: string) => {
    setSystemPassword(newPassword)
    saveSystemPassword(newPassword)
    setUsers((prev) => prev.map((u) => ({ ...u, password: newPassword })))
  }

  const updateGamification = (userId: string, cb: (g: GamificationData) => GamificationData) => {
    setUsers((prev) => {
      let me: User | undefined
      const next = prev.map((u) => {
        if (u.id === userId) {
          const currentG = u.gamification || {
            points: 0,
            level: 1,
            badges: [],
            evaluations: {},
            quizStreak: 0,
            incorrectQuizzes: [],
          }
          const updated = { ...u, gamification: cb({ ...currentG }) }
          me = updated
          return updated
        }
        return u
      })
      setUser((curr) => (curr?.id === userId && me ? me : curr))
      return next
    })
  }

  const completeEvaluation = (userId: string, area: EvaluationArea) => {
    updateGamification(userId, (g) => {
      if (g.evaluations[area]) return g
      g.evaluations[area] = new Date().toISOString()
      g.points += 100
      g.level = Math.floor(g.points / 300) + 1
      return g
    })
  }

  const answerQuiz = (userId: string, correct: boolean, questionId: number) => {
    const todayStr = new Date().toISOString().split('T')[0]
    updateGamification(userId, (g) => {
      if (!g.incorrectQuizzes) g.incorrectQuizzes = []
      g.lastQuizDate = todayStr

      if (correct) {
        g.points += 10
        g.quizStreak += 1
        if (g.quizStreak === 5) {
          g.points += 30
          g.quizStreak = 0
          if (!g.badges.includes('Mestre do Quiz')) g.badges = [...g.badges, 'Mestre do Quiz']
        }
        g.incorrectQuizzes = g.incorrectQuizzes.filter((id) => id !== questionId)
      } else {
        g.quizStreak = 0
        if (!g.incorrectQuizzes.includes(questionId)) g.incorrectQuizzes.push(questionId)
      }
      g.level = Math.floor(g.points / 300) + 1
      return g
    })
  }

  const answerKidsQuiz = (userId: string, date: string, points: number) =>
    updateGamification(userId, (g) => {
      g.kidsQuizDate = date
      g.points += points
      g.level = Math.floor(g.points / 300) + 1
      return g
    })

  const createBattle = (challengerId: string, opponentId: string) => {
    const newBattle: Battle = {
      id: `b${Date.now()}`,
      challengerId,
      opponentId,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    setBattles((prev) => [...prev, newBattle])
    toast({ title: 'Desafio Enviado!', description: 'Aguarde o oponente aceitar a batalha.' })
  }

  const acceptBattle = (battleId: string) => {
    setBattles((prev) => prev.map((b) => (b.id === battleId ? { ...b, status: 'accepted' } : b)))
  }

  const submitBattleScore = (battleId: string, userId: string, score: number) => {
    setBattles((prev) => {
      const next = [...prev]
      const idx = next.findIndex((b) => b.id === battleId)
      if (idx === -1) return next

      const battle = { ...next[idx] }
      const isChallenger = battle.challengerId === userId
      if (isChallenger) battle.challengerScore = score
      else battle.opponentScore = score

      if (battle.challengerScore !== undefined && battle.opponentScore === undefined)
        battle.opponentScore = Math.floor(Math.random() * 6)
      else if (battle.opponentScore !== undefined && battle.challengerScore === undefined)
        battle.challengerScore = Math.floor(Math.random() * 6)

      if (battle.challengerScore !== undefined && battle.opponentScore !== undefined) {
        battle.status = 'completed'
        if (battle.challengerScore > battle.opponentScore) battle.winnerId = battle.challengerId
        else if (battle.opponentScore > battle.challengerScore) battle.winnerId = battle.opponentId
        else battle.winnerId = 'draw'

        setTimeout(() => {
          if (battle.winnerId === 'draw') {
            updateGamification(battle.challengerId, (g) => ({ ...g, points: g.points + 20 }))
            updateGamification(battle.opponentId, (g) => ({ ...g, points: g.points + 20 }))
          } else if (battle.winnerId) {
            updateGamification(battle.winnerId, (g) => ({ ...g, points: g.points + 50 }))
          }
        }, 100)
      }
      next[idx] = battle
      return next
    })
  }

  const updateExamStatus = (
    id: string,
    status: ExamRecord['status'],
    updates?: Partial<ExamRecord>,
  ) => setExams((prev) => prev.map((e) => (e.id === id ? { ...e, status, ...updates } : e)))

  const requestExam = (studentId: string, currentBelt: Belt, targetBelt: Belt) => {
    const student = users.find((u) => u.id === studentId)
    if (!student) return
    const newExam: ExamRecord = {
      id: `e${Date.now()}`,
      studentId,
      studentName: student.name,
      currentBelt,
      targetBelt,
      status: 'pending_technical_approval',
      date: '2025-06-29',
      createdAt: new Date().toISOString(),
    }
    setExams((prev) => [...prev, newExam])
    toast({
      title: 'Inscrição Solicitada!',
      description: 'Sua solicitação foi enviada para o professor.',
    })
  }

  const startArenaEvaluation = (
    studentId: string,
    currentBelt: Belt,
    targetBelt: Belt,
    mentorName: string,
  ) => {
    const student = users.find((u) => u.id === studentId)
    const newExam: ExamRecord = {
      id: `e${Date.now()}`,
      studentId,
      studentName: student?.name || '',
      currentBelt,
      targetBelt,
      status: 'evaluating',
      date: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      arenaEvaluations: {},
    }
    setExams((prev) => [...prev, newExam])
    return newExam.id
  }

  const evaluateExamArenaItem = (
    examId: string,
    category: EvaluationCategory,
    score: number,
    comment: string,
    mentorName: string,
  ) => {
    setExams((prev) =>
      prev.map((e) => {
        if (e.id === examId) {
          const arenaEvaluations = { ...e.arenaEvaluations, [category]: { score, comment } }
          const isComplete = Object.keys(arenaEvaluations).length === 5

          setTimeout(() => {
            if (isComplete) {
              toast({
                title: 'Avaliação Finalizada',
                description: 'Todas as áreas foram avaliadas! Pagamento liberado para o aluno.',
                className: 'bg-green-50 border-green-200 text-green-800',
              })
            } else {
              toast({
                title: 'Notificação do Aluno',
                description: `Mestre ${mentorName} avaliou seu desempenho em ${category}!`,
                className: 'bg-indigo-50 border-indigo-200 text-indigo-800',
              })
            }
          }, 100)

          return {
            ...e,
            arenaEvaluations,
            status: isComplete ? 'authorized_for_payment' : e.status,
          }
        }
        return e
      }),
    )
  }

  const finishArenaEvaluation = (examId: string) => {
    setExams((prev) =>
      prev.map((e) => (e.id === examId ? { ...e, status: 'authorized_for_payment' } : e)),
    )
  }

  const registerPayment = (examId: string) => {
    const exam = exams.find((e) => e.id === examId)
    if (!exam) return
    const newPayment: PaymentRecord = {
      id: `p${Date.now()}`,
      examId,
      studentName: exam.studentName,
      amount: 150,
      status: 'pending',
      date: new Date().toISOString(),
    }
    setPayments((prev) => [...prev, newPayment])
    updateExamStatus(examId, 'payment_under_review')
  }

  const verifyPayment = (paymentId: string) => {
    setPayments((prev) => prev.map((p) => (p.id === paymentId ? { ...p, status: 'verified' } : p)))
    const payment = payments.find((p) => p.id === paymentId)
    if (payment) {
      updateExamStatus(payment.examId, 'theory_unlocked')
    }
  }

  const rejectPayment = (paymentId: string) => {
    const payment = payments.find((p) => p.id === paymentId)
    if (payment) {
      updateExamStatus(payment.examId, 'authorized_for_payment')
    }
    setPayments((prev) => prev.filter((p) => p.id !== paymentId))
  }

  const submitTheory = (examId: string, score: number, answers?: Record<number, any>) =>
    updateExamStatus(examId, 'theory_done', {
      theoreticalScore: score,
      theoreticalAnswers: answers,
    })

  const evaluateExam = (
    examId: string,
    practicalScore: number,
    obs: string,
    approved: boolean,
    criteriaDetails?: Record<string, CriterionEvaluation>,
  ) => {
    setExams((prev) =>
      prev.map((e) => {
        if (e.id === examId) {
          const nextStatus =
            e.status === 'pending_technical_approval'
              ? approved
                ? 'authorized_for_payment'
                : 'rejected'
              : approved
                ? 'approved'
                : 'rejected'

          return {
            ...e,
            status: nextStatus as ExamStatus,
            practicalScore,
            observations: obs,
            ...(criteriaDetails ? { criteriaDetails } : {}),
          }
        }
        return e
      }),
    )
  }

  const authorizeForExam = (examId: string) => updateExamStatus(examId, 'authorized_for_payment')

  const masterEvaluateExam = (
    examId: string,
    criteriaDetails: Record<string, CriterionEvaluation>,
    approved: boolean,
  ) => {
    const vals = Object.values(criteriaDetails)
    const avg = vals.length ? Math.round(vals.reduce((a, b) => a + b.score, 0) / vals.length) : 0
    updateExamStatus(examId, approved ? 'approved' : 'rejected', {
      practicalScore: avg,
      criteriaDetails,
    })
  }

  const bulkApproveExams = (examIds: string[]) => {
    setExams((prev) =>
      prev.map((e) => {
        if (examIds.includes(e.id)) {
          return {
            ...e,
            status: 'approved',
            practicalScore: 8,
            criteriaDetails: {
              'Técnica Geral': { score: 8, comment: 'Aprovado em avaliação em massa.' },
            },
          }
        }
        return e
      }),
    )
  }

  const inviteExam = (studentId: string, targetBelt: Belt) => {
    const student = users.find((u) => u.id === studentId)
    if (!student) return
    const newExam: ExamRecord = {
      id: `e${Date.now()}`,
      studentId,
      studentName: student.name,
      currentBelt: student.belt || 'Branca',
      targetBelt,
      status: 'pending_technical_approval',
      date: '2025-06-29',
      createdAt: new Date().toISOString(),
    }
    setExams((prev) => [...prev, newExam])
  }

  const approveAdmin = (userId: string) => updateUser(userId, { status: 'active' })
  const rejectAdmin = (userId: string) => updateUser(userId, { status: 'rejected' })
  const sendMessage = (
    senderId: string,
    receiverId: string,
    content: string,
    context: ChatContext,
  ) =>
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
  const markMessagesAsRead = (senderId: string, receiverId: string) =>
    setMessages((prev) =>
      prev.map((m) =>
        m.senderId === senderId && m.receiverId === receiverId ? { ...m, read: true } : m,
      ),
    )

  const addMemory = (userId: string, memory: Omit<Memory, 'id'>) => {
    setUsers((prev) => {
      let me: User | undefined
      const next = prev.map((u) => {
        if (u.id === userId) {
          const newMemories = u.memories ? [...u.memories] : []
          newMemories.push({ ...memory, id: `mem${Date.now()}` })
          const updated = { ...u, memories: newMemories }
          me = updated
          return updated
        }
        return u
      })
      if (me && user?.id === userId) setUser(me)
      return next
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
        messages,
        announcements,
        battles,
        instructors,
        technicalGuides,
        addInstructor,
        removeInstructor,
        addTechnicalGuide,
        login,
        loginWithId,
        logout: () => setUser(null),
        registerUser,
        updateUser,
        systemPassword,
        updateSystemPassword,
        updateExamStatus,
        requestExam,
        startArenaEvaluation,
        evaluateExamArenaItem,
        finishArenaEvaluation,
        registerPayment,
        verifyPayment,
        rejectPayment,
        submitTheory,
        evaluateExam,
        authorizeForExam,
        masterEvaluateExam,
        bulkApproveExams,
        inviteExam,
        approveAdmin,
        rejectAdmin,
        sendMessage,
        markMessagesAsRead,
        completeEvaluation,
        answerQuiz,
        answerKidsQuiz,
        createBattle,
        acceptBattle,
        submitBattleScore,
        addMemory,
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
