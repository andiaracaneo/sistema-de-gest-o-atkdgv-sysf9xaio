export type Role = 'student' | 'teacher' | 'admin'
export type Belt =
  | 'Kids Branca'
  | 'Kids Amarela'
  | 'Kids Azul'
  | 'Kids Vermelha'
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

export type ExamStatus =
  | 'invited'
  | 'pending_payment'
  | 'registered'
  | 'theory_done'
  | 'evaluated'
  | 'approved'
  | 'rejected'

export type UserStatus = 'active' | 'pending' | 'rejected'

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
  status?: UserStatus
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
