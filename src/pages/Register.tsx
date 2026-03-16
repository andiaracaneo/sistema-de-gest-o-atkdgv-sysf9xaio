import { Link } from 'react-router-dom'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import logoImg from '../assets/logo-atkdgv_2022-ed746.png'
import { RegisterForm } from '@/components/auth/RegisterForm'

export default function Register() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4 py-8">
      <div className="w-full max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <Link to="/" className="flex flex-col items-center">
          <img
            src={logoImg}
            alt="ATK DGV Logo"
            className="h-24 w-auto object-contain drop-shadow-md transition-transform hover:scale-105 duration-300"
          />
        </Link>

        <Card className="border-2 shadow-lg bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/75">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Criar Nova Conta</CardTitle>
            <CardDescription className="text-center">
              Preencha os dados abaixo para se cadastrar na ATK DGV
            </CardDescription>
          </CardHeader>
          <RegisterForm />
        </Card>
      </div>
    </div>
  )
}
