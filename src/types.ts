export type Role = 'student' | 'teacher' | 'admin' | 'master'
export type Belt =
  | 'Kids Branca'
  | 'Kids Amarela'
  | 'Kids Verde'
  | 'Kids Azul'
  | 'Kids Vermelha'
  | 'Kids branca'
  | 'Kids amarela'
  | 'Kids verde'
  | 'Kids azul'
  | 'Kids vermelha'
  | 'Branca'
  | 'Amarela'
  | 'Amarela Ponta Verde'
  | 'Verde'
  | 'Verde Ponta Azul'
  | 'Azul'
  | 'Azul Ponta Vermelha'
  | 'Vermelha'
  | 'Vermelha Ponta Preta'
  | 'Candidato a Faixa Preta'
  | 'Preta'
  | 'Faixa branca'
  | 'Faixa amarela'
  | 'Faixa Amarela ponta verde'
  | 'Faixa verde'
  | 'Faixa verde ponta azul'
  | 'Faixa azul'
  | 'Faixa azul ponta vermelha'
  | 'Faixa vermelha'
  | 'Faixa vermelha ponta preta'
  | 'Faixa candidato a faixa preta'
  | 'Faixa Preta 1ºDan'
  | 'Faixa Preta 2ºDan'
  | 'Faixa Preta 3ºDan'
  | 'Faixa Preta 4ºDan'
  | 'Faixa Preta 5ºDan'

export type EvaluationCategory = 'Poomsae' | 'Chute' | 'Defesa' | 'Sambô' | 'Geral'

export type ExamStatus =
  | 'invited'
  | 'pending_technical_approval'
  | 'evaluating'
  | 'authorized_for_payment'
  | 'payment_under_review'
  | 'theory_unlocked'
  | 'theory_done'
  | 'authorized_by_professor'
  | 'evaluated'
  | 'approved'
  | 'rejected'

export type UserStatus = 'active' | 'pending' | 'rejected'

export type ChatContext = 'Dúvidas sobre Treinos' | 'Exames de Faixa' | 'Geral'

export type EvaluationArea = 'Poomsae' | 'Chute' | 'Defesa' | 'Sambô' | 'Geral'

export type GuideCategory = 'Poomsae' | 'Luta' | 'Defesa Pessoal'

export interface TechnicalGuide {
  id: string
  title: string
  description: string
  category: GuideCategory
  type: 'video' | 'pdf'
  url: string
  thumb?: string
}

export interface Announcement {
  id: string
  title: string
  description: string
  category: 'Event' | 'Holiday' | 'Schedule Change' | 'General'
  date: string
}

export interface GamificationData {
  points: number
  level: number
  badges: string[]
  evaluations: Partial<Record<EvaluationArea, string>>
  quizStreak: number
  incorrectQuizzes?: number[]
  kidsQuizDate?: string
  lastQuizDate?: string
}

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  timestamp: string
  context: ChatContext
  read: boolean
}

export interface NotificationPreferences {
  progressUpdates: boolean
  evaluationStatus: boolean
}

export type MemoryCategory = 'Exame de Faixa' | 'Entrega de Faixa' | 'Competição' | 'Outros'

export interface Memory {
  id: string
  url: string
  title: string
  category: MemoryCategory
  date: string
}

export interface User {
  id: string
  name: string
  email?: string
  password?: string
  role: Role
  belt?: Belt
  team?: string
  avatar?: string
  affiliateCode?: string
  status?: UserStatus
  birthDate?: string
  cpf?: string
  rg?: string
  issuingBody?: string
  gender?: string
  nationality?: string
  placeOfBirth?: string
  profession?: string
  maritalStatus?: string
  mentor?: string
  address?: string
  addressNumber?: string
  addressComplement?: string
  neighborhood?: string
  city?: string
  state?: string
  zipCode?: string
  phone?: string
  healthInfo?: string
  emergencyContactName?: string
  emergencyContactPhone?: string
  fathersName?: string
  mothersName?: string
  responsibleCpf?: string
  documentRgCpfUrl?: string
  medicalCertificateUrl?: string
  medicalCertificateExpirationDate?: string
  termsAccepted?: boolean
  imageTermsAccepted?: boolean
  gamification?: GamificationData
  notificationPreferences?: NotificationPreferences
  memories?: Memory[]
  createdAt?: string
}

export interface CriterionEvaluation {
  score: number
  comment: string
}

export interface ExamRecord {
  id: string
  studentId: string
  studentName: string
  currentBelt: Belt
  targetBelt: Belt
  status: ExamStatus
  date: string
  theoreticalScore?: number
  theoreticalAnswers?: Record<number, any>
  practicalScore?: number
  observations?: string
  criteriaScores?: Record<string, number>
  criteriaDetails?: Record<string, CriterionEvaluation>
  arenaEvaluations?: Partial<Record<EvaluationCategory, CriterionEvaluation>>
  createdAt?: string
}

export interface PaymentRecord {
  id: string
  examId: string
  studentName: string
  amount: number
  status: 'pending' | 'verified'
  date: string
}

export type BattleStatus = 'pending' | 'accepted' | 'completed' | 'declined'

export interface Battle {
  id: string
  challengerId: string
  opponentId: string
  status: BattleStatus
  challengerScore?: number
  opponentScore?: number
  winnerId?: string | 'draw'
  createdAt: string
}
