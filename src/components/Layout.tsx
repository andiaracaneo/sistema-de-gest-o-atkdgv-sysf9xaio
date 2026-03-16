import { Link, Outlet, useLocation } from 'react-router-dom'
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
} from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import {
  LayoutDashboard,
  GraduationCap,
  DollarSign,
  BookOpen,
  Settings,
  Users,
  Shield,
} from 'lucide-react'
import logoImg from '../assets/logo-atkdgv_2022-ed746.png'

const menuItems = [
  { title: 'Dashboard', icon: LayoutDashboard, url: '/dashboard' },
  { title: 'Financeiro', icon: DollarSign, url: '/financeiro' },
  { title: 'Exames', icon: GraduationCap, url: '/exames' },
  { title: 'Guia Técnico', icon: BookOpen, url: '/guia-tecnico' },
  { title: 'Família', icon: Users, url: '/familia' },
  { title: 'Administração', icon: Shield, url: '/admin' },
  { title: 'Configurações', icon: Settings, url: '/configuracoes' },
]

export function Layout() {
  const location = useLocation()

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b py-4 px-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            <img src={logoImg} alt="ATK DGV Logo" className="h-12 w-auto object-contain" />
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-bold leading-tight text-primary truncate">ATK DGV</span>
              <span className="text-xs text-muted-foreground truncate">Gestão Integrada</span>
            </div>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Menu Principal</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {menuItems.map((item) => {
                  const isActive = location.pathname.startsWith(item.url)
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={isActive} tooltip={item.title}>
                        <Link to={item.url}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mx-2 h-4 md:hidden" />
          <div className="md:hidden flex items-center">
            <Link to="/dashboard" className="flex items-center transition-opacity hover:opacity-80">
              <img src={logoImg} alt="ATK DGV Logo" className="h-8 w-auto object-contain" />
            </Link>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto bg-muted/20">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
