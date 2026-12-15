import { Link, Outlet, useLocation, Navigate } from 'react-router-dom'
import { Suspense } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import {
  LayoutDashboard,
  GraduationCap,
  DollarSign,
  BookOpen,
  Settings,
  Users,
  Shield,
  LogOut,
  UserCircle,
} from 'lucide-react'
import logoImg from '../assets/logo-atkdgv_2022-ed746.png'

const GlobalLoader = () => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
    <div className="flex flex-col items-center space-y-4 animate-in fade-in duration-500">
      <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      <p className="text-slate-500 font-medium animate-pulse text-sm">Carregando Tela...</p>
    </div>
  </div>
)

export function Layout() {
  const location = useLocation()
  const { user, logout, exams, payments } = useAppStore()

  if (!user) {
    return <Navigate to="/" replace />
  }

  const pendingMaster = exams.filter((e) => e.status === 'theory_done').length > 0
  const pendingAdmin = payments.filter((p) => p.status === 'pending').length > 0

  const getMenuItems = () => {
    const baseItems = [
      { title: 'Dashboard', icon: LayoutDashboard, url: '/dashboard' },
      { title: 'Exames', icon: GraduationCap, url: '/exames' },
      { title: 'Guia Técnico', icon: BookOpen, url: '/guia-tecnico' },
    ]

    if (user.role === 'admin') {
      return [
        { title: 'Painel Administrativo', icon: Shield, url: '/admin' },
        { title: 'Financeiro', icon: DollarSign, url: '/financeiro', badge: pendingAdmin },
        { title: 'Guia Técnico', icon: BookOpen, url: '/guia-tecnico' },
      ]
    }

    if (user.role === 'master') {
      return [
        { title: 'Painel da Mestra', icon: LayoutDashboard, url: '/dashboard' },
        { title: 'Exames e Aprovações', icon: GraduationCap, url: '/exames' },
        { title: 'Avaliação Final', icon: Shield, url: '/exames/mestre', badge: pendingMaster },
      ]
    }

    if (user.role === 'teacher') {
      return [
        { title: 'Meus Alunos', icon: Users, url: '/dashboard' },
        { title: 'Exames', icon: GraduationCap, url: '/exames' },
        { title: 'Guia Técnico', icon: BookOpen, url: '/guia-tecnico' },
      ]
    }

    // Student specific
    return [
      ...baseItems,
      { title: 'Família', icon: Users, url: '/familia' },
      { title: 'Configurações', icon: Settings, url: '/configuracoes' },
    ]
  }

  const menuItems = getMenuItems()

  return (
    <SidebarProvider>
      <Sidebar className="border-r shadow-sm">
        <SidebarHeader className="border-b py-4 px-4 bg-slate-50/50">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            <img src={logoImg} alt="ATK DGV Logo" className="h-10 w-auto object-contain" />
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-black leading-tight text-slate-800 truncate">
                ATK DGV
              </span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-600 truncate">
                {user.role === 'master' ? 'Painel da Mestra' : 'Gestão Integrada'}
              </span>
            </div>
          </Link>
        </SidebarHeader>

        <SidebarContent className="bg-white">
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Menu Principal
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {menuItems.map((item) => {
                  const isActive =
                    location.pathname === item.url ||
                    (item.url !== '/dashboard' && location.pathname.startsWith(item.url))

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.title}
                        className={`transition-colors py-2.5 h-auto ${isActive ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                      >
                        <Link to={item.url} className="w-full flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <item.icon
                              className={`h-4 w-4 shrink-0 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}
                            />
                            <span className="truncate">{item.title}</span>
                          </div>
                          {item.badge && (
                            <span className="flex h-2 w-2 relative shrink-0 ml-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t bg-slate-50/50 p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 shrink-0 overflow-hidden border border-indigo-200">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <UserCircle className="w-6 h-6" />
              )}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
              {user.email && <p className="text-xs text-slate-500 truncate">{user.email}</p>}
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
            onClick={logout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair do Sistema
          </Button>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-4 border-b bg-white px-4 shadow-sm relative z-10">
          <SidebarTrigger className="-ml-1 text-slate-500 hover:text-indigo-600" />
          <Separator orientation="vertical" className="h-6 hidden sm:block" />
          <div className="flex flex-1 items-center justify-between">
            <Link to="/dashboard" className="flex items-center transition-opacity hover:opacity-80">
              <img
                src={logoImg}
                alt="ATK DGV Logo"
                className="h-8 w-auto object-contain sm:hidden"
              />
              <span className="ml-2 font-bold text-slate-800 hidden sm:inline-block">
                Portal ATKDGV
              </span>
            </Link>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto bg-slate-50 min-h-[calc(100vh-4rem)]">
          <Suspense fallback={<GlobalLoader />}>
            <Outlet />
          </Suspense>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
