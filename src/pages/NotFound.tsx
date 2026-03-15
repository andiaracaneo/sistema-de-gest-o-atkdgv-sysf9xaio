import { useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

const NotFound = () => {
  const location = useLocation()

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname)
  }, [location.pathname])

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-bold text-primary">404</h1>
        <p className="text-xl text-slate-600">Página não encontrada</p>
        <p className="text-sm text-slate-400 max-w-sm mx-auto">
          O caminho que você tentou acessar não existe ou foi movido.
        </p>
        <div className="pt-4">
          <Button asChild>
            <Link to="/">Voltar para o Início</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default NotFound
