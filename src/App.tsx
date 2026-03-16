import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import { Layout } from '@/components/Layout'
import { AppProvider } from '@/stores/useAppStore'
import Index from '@/pages/Index'

const Register = lazy(() => import('@/pages/Register'))
const SelectProfile = lazy(() => import('@/pages/SelectProfile'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Financeiro = lazy(() => import('@/pages/Financeiro'))
const Exames = lazy(() => import('@/pages/Exames'))
const GuiaTecnico = lazy(() => import('@/pages/GuiaTecnico'))
const FamilyDashboard = lazy(() => import('@/pages/FamilyDashboard'))
const Admin = lazy(() => import('@/pages/Admin'))
const Settings = lazy(() => import('@/pages/Settings'))
const Avaliacao = lazy(() => import('@/pages/exams/Avaliacao'))
const EvaluationArena = lazy(() => import('@/pages/exams/EvaluationArena'))
const ExameTeorico = lazy(() => import('@/pages/exams/ExameTeorico'))
const MasterEvaluation = lazy(() => import('@/pages/exams/MasterEvaluation'))
const NotFound = lazy(() => import('@/pages/NotFound'))

const GlobalLoader = () => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
    <div className="flex flex-col items-center space-y-4 animate-in fade-in duration-500">
      <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      <p className="text-slate-500 font-medium animate-pulse text-sm">Carregando...</p>
    </div>
  </div>
)

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Suspense fallback={<GlobalLoader />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/register" element={<Register />} />
            <Route path="/select-profile" element={<SelectProfile />} />

            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/financeiro" element={<Financeiro />} />
              <Route path="/exames" element={<Exames />} />
              <Route path="/exames/avaliacao/:id" element={<Avaliacao />} />
              <Route path="/exames/arena/:id" element={<EvaluationArena />} />
              <Route path="/exames/teorico/:id" element={<ExameTeorico />} />
              <Route path="/exames/mestre" element={<MasterEvaluation />} />
              <Route path="/guia-tecnico" element={<GuiaTecnico />} />
              <Route path="/familia" element={<FamilyDashboard />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/configuracoes" element={<Settings />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Toaster />
      </Router>
    </AppProvider>
  )
}
