export const orderedBelts = [
  'Kids Branca',
  'Kids Amarela',
  'Kids Azul',
  'Kids Vermelha',
  'Branca',
  'Amarela',
  'Amarela Ponta Verde',
  'Verde',
  'Verde Ponta Azul',
  'Azul',
  'Azul Ponta Vermelha',
  'Vermelha',
  'Vermelha Ponta Preta',
  'Candidato a Faixa Preta',
  'Preta',
]

export const getBeltClass = (belt?: string) => {
  if (!belt) return 'bg-white border-2 border-slate-200 text-slate-800'
  const b = belt.toLowerCase()
  if (b.includes('preta')) return 'bg-slate-900 text-white'
  if (b.includes('vermelha')) return 'bg-red-600 text-white'
  if (b.includes('azul')) return 'bg-blue-600 text-white'
  if (b.includes('verde')) return 'bg-green-600 text-white'
  if (b.includes('amarela')) return 'bg-yellow-400 text-yellow-900'
  return 'bg-white border-2 border-slate-200 text-slate-800'
}

export const AffiliateBadge = ({ code }: { code?: string }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-md font-mono text-sm border border-primary/20 mt-2 mb-6">
    <span className="font-semibold uppercase text-xs tracking-wider">Cód. Filiado:</span>
    {code}
  </div>
)
