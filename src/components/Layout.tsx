import { Outlet, useNavigate, Link, useLocation, Navigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import {
  Home,
  ClipboardList,
  Wallet,
  FileBarChart,
  LogOut,
  Settings,
  Users,
  Award,
  Video,
} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PaymentLockScreen } from './PaymentLockScreen'

export default function Layout() {
  const { user, users, logout, exams } = useAppStore()
  const navigate = useNavigate()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/" replace />
  }

  const siblingAccounts = users.filter((u) => u.email === user.email)
  const hasMultipleProfiles = siblingAccounts.length > 1

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navItems = [
    {
      title: 'Início',
      icon: Home,
      path: '/dashboard',
      roles: ['student', 'teacher', 'admin', 'master'],
      show: true,
    },
    {
      title: 'Guia Técnico',
      icon: Video,
      path: '/guia-tecnico',
      roles: ['student', 'teacher', 'admin', 'master'],
      show: true,
    },
    {
      title: 'Painel Familiar',
      icon: Users,
      path: '/family',
      roles: ['student'],
      show: hasMultipleProfiles,
    },
    {
      title: 'Exames',
      icon: ClipboardList,
      path: '/exames',
      roles: ['student', 'teacher', 'master'],
      show: true,
    },
    {
      title: 'Avaliação Mestra',
      icon: Award,
      path: '/master-evaluation',
      roles: ['master'],
      show: true,
    },
    { title: 'Financeiro', icon: Wallet, path: '/financeiro', roles: ['admin'], show: true },
    { title: 'Gestão', icon: FileBarChart, path: '/admin', roles: ['admin'], show: true },
  ]

  const filteredNav = navItems.filter((item) => item.roles.includes(user.role) && item.show)

  const pendingPaymentExam = exams.find(
    (e) => e.studentId === user.id && e.status === 'authorized_for_payment',
  )

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50 relative">
        {pendingPaymentExam && <PaymentLockScreen exam={pendingPaymentExam} />}

        <Sidebar className="border-r border-slate-200">
          <SidebarHeader className="p-4 flex flex-row items-center gap-2">
            <img
              src="https://img.usecurling.com/i?q=taekwondo&color=blue"
              alt="ATKDGV"
              className="h-10 w-10 object-contain"
              crossOrigin="anonymous"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <div className="flex flex-col">
              <span className="font-bold text-primary leading-tight">ATKDGV</span>
              <span className="text-[10px] text-muted-foreground leading-tight">
                Portal do Aluno
              </span>
            </div>
          </SidebarHeader>
          <SidebarContent className="px-2 py-4">
            <SidebarMenu>
              {filteredNav.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton asChild isActive={location.pathname.startsWith(item.path)}>
                    <Link
                      to={item.path}
                      className="flex items-center gap-3 px-3 py-2 rounded-md transition-colors hover:bg-slate-100"
                    >
                      <item.icon className="h-5 w-5 text-slate-500" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-slate-200">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9 border border-slate-200">
                {user.avatar && <AvatarImage src={user.avatar} />}
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-semibold truncate">{user.name}</span>
                <span className="text-xs text-slate-500 capitalize">
                  {user.role === 'student'
                    ? 'Aluno'
                    : user.role === 'teacher'
                      ? 'Professor'
                      : user.role === 'master'
                        ? 'Mestre'
                        : 'Gestor'}
                </span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-col flex-1 w-full overflow-hidden">
          <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="flex items-center gap-3">
                <img
                  src="https://img.usecurling.com/i?q=taekwondo&color=blue"
                  alt="ATKDGV"
                  className="h-8 w-8 object-contain"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                <h1 className="text-lg font-bold text-primary hidden sm:block leading-none">
                  ATKDGV{' '}
                  <span className="font-normal text-slate-500 text-sm ml-2">
                    {filteredNav.find((n) => location.pathname.startsWith(n.path))?.title ||
                      'Painel'}
                  </span>
                </h1>
                <h1 className="text-lg font-bold text-primary sm:hidden leading-none">ATKDGV</h1>
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10 border border-slate-200">
                    {user.avatar && <AvatarImage src={user.avatar} />}
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/settings')} className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Configurações</span>
                </DropdownMenuItem>
                {hasMultipleProfiles && (
                  <DropdownMenuItem
                    onClick={() => navigate('/select-profile', { state: { email: user.email } })}
                    className="cursor-pointer"
                  >
                    <Users className="mr-2 h-4 w-4" />
                    <span>Trocar Perfil</span>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-600 focus:text-red-600 cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sair do sistema</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          <main className="flex-1 overflow-y-auto p-4 md:p-8 animate-fade-in-up">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
