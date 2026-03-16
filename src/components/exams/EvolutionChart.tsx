import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart'
import { CriterionEvaluation } from '@/types'

export function EvolutionChart({
  currentScores,
  previousScores,
}: {
  currentScores: Record<string, CriterionEvaluation>
  previousScores?: Record<string, CriterionEvaluation>
}) {
  const data = Object.keys(currentScores).map((key) => ({
    name: key,
    Atual: currentScores[key].score,
    Anterior: previousScores?.[key]?.score || 0,
  }))

  const config = {
    Atual: { label: 'Atual', color: 'hsl(var(--primary))' },
    Anterior: { label: 'Anterior', color: 'hsl(var(--muted-foreground))' },
  }

  return (
    <div className="h-[300px] w-full mt-4">
      <ChartContainer config={config} className="h-full w-full">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="Anterior" fill="var(--color-Anterior)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Atual" fill="var(--color-Atual)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
