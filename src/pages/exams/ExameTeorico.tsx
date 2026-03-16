import { Navigate, useParams } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { TheoryExamInline } from '@/components/dashboard/TheoryExamInline'
import { useNavigate } from 'react-router-dom'

export default function ExameTeorico() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { exams, user } = useAppStore()

  if (!user) return null
  const exam = exams.find((e) => e.id === id)

  if (user.role === 'student' && exam?.studentId !== user.id) {
    return <Navigate to="/exames" replace />
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <TheoryExamInline examId={id as string} onComplete={() => navigate('/dashboard')} />
    </div>
  )
}
