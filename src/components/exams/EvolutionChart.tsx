import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, Tooltip } from 'recharts'
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart'
import { CriterionEvaluation } from '@/types'

interface EvolutionChartProps {
  currentScores: Record<string, CriterionEvaluation>
  previousScores?: Record<string, CriterionEvaluation>
}

export function EvolutionChart({ currentScores, previousScores }: EvolutionChartProps) {
  if (!previousScores || Object.keys(previousScores).length === 0) {
    return (
      <div className="flex items-center justify-center h-48 bg-slate-50 border border-dashed rounded-lg text-muted-foreground text-sm font-medium">
        Sem registros de exames anteriores detalhados para comparar evolução.
      </div>
    )
  }

  const data = Object.keys(currentScores).map((key) => ({
    name: key,
    Anterior: previousScores[key]?.score || 0,
    Atual: currentScores[key].score,
  }))

  const config = {
    Anterior: { label: 'Nota Anterior', color: 'hsl(var(--muted-foreground))' },
    Atual: { label: 'Nota Atual', color: 'hsl(var(--primary))' },
  }

  return (
    <div className="h-[280px] w-full mt-2">
      <ChartContainer config={config} className="h-full w-full">
        <BarChart data={data} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.5} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} tickMargin={10} axisLine={false} />
          <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            content={<ChartTooltipContent />}
            cursor={{ fill: 'var(--color-muted)', opacity: 0.2 }}
          />
          <Legend
            verticalAlign="top"
            height={36}
            iconType="circle"
            wrapperStyle={{ fontSize: '12px' }}
          />
          <Bar dataKey="Anterior" fill="var(--color-Anterior)" radius={[4, 4, 0, 0]} barSize={28} />
          <Bar dataKey="Atual" fill="var(--color-Atual)" radius={[4, 4, 0, 0]} barSize={28} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
