import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppProvider } from './stores/useAppStore'

import Layout from './components/Layout'
import Index from './pages/Index'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import FamilyDashboard from './pages/FamilyDashboard'
import SettingsPage from './pages/Settings'
import Exames from './pages/Exames'
import ExameInscricao from './pages/exams/ExameInscricao'
import ExameTeorico from './pages/exams/ExameTeorico'
import Avaliacao from './pages/exams/Avaliacao'
import MasterEvaluation from './pages/exams/MasterEvaluation'
import Financeiro from './pages/Financeiro'
import Admin from './pages/Admin'
import SelectProfile from './pages/SelectProfile'
import NotFound from './pages/NotFound'
import GuiaTecnico from './pages/GuiaTecnico'

const App = () => (
  <AppProvider>
    <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/register" element={<Register />} />
          <Route path="/select-profile" element={<SelectProfile />} />

          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/family" element={<FamilyDashboard />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/exames" element={<Exames />} />
            <Route path="/exames/inscricao/:id" element={<ExameInscricao />} />
            <Route path="/exames/teorico/:id" element={<ExameTeorico />} />
            <Route path="/exames/avaliar/:id" element={<Avaliacao />} />
            <Route path="/master-evaluation" element={<MasterEvaluation />} />
            <Route path="/financeiro" element={<Financeiro />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/guia-tecnico" element={<GuiaTecnico />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </BrowserRouter>
  </AppProvider>
)

export default App
