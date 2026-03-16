import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import { Layout } from '@/components/Layout'
import { AppProvider } from '@/stores/useAppStore'
import Index from '@/pages/Index'
import Register from '@/pages/Register'
import SelectProfile from '@/pages/SelectProfile'
import Dashboard from '@/pages/Dashboard'
import Financeiro from '@/pages/Financeiro'
import Exames from '@/pages/Exames'
import GuiaTecnico from '@/pages/GuiaTecnico'
import FamilyDashboard from '@/pages/FamilyDashboard'
import Admin from '@/pages/Admin'
import Settings from '@/pages/Settings'
import Avaliacao from '@/pages/exams/Avaliacao'
import EvaluationArena from '@/pages/exams/EvaluationArena'
import ExameTeorico from '@/pages/exams/ExameTeorico'
import MasterEvaluation from '@/pages/exams/MasterEvaluation'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <AppProvider>
      <Router>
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
        <Toaster />
      </Router>
    </AppProvider>
  )
}
