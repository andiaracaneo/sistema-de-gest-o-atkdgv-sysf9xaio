export type Role = 'student' | 'teacher' | 'admin'
export type Belt = 'Branca' | 'Amarela' | 'Verde' | 'Azul' | 'Vermelha' | 'Preta'
export type ExamStatus =
  | 'invited'
  | 'pending_payment'
  | 'registered'
  | 'theory_done'
  | 'evaluated'
  | 'approved'
  | 'rejected'

export interface User {
  id: string
  name: string
  email: string
  password?: string
  role: Role
  belt?: Belt
  team?: string
  avatar?: string
  affiliateCode?: string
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
  practicalScore?: number
  observations?: string
}

export interface PaymentRecord {
  id: string
  examId: string
  studentName: string
  amount: number
  status: 'pending' | 'verified'
  date: string
}
