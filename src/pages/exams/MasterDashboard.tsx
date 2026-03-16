import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { ExamRecord } from '@/types'
import { CheckCircle2, TrendingUp } from 'lucide-react'
import { SpecialAttentionPanel } from '@/components/dashboard/SpecialAttentionPanel'

interface Props {
  exams: ExamRecord[]
}

export default function MasterDashboard({ exams }: Props) {
  const evaluated = exams.filter((e) => e.status === 'approved' || e.status === 'rejected')
  const approved = evaluated.filter((e) => e.status === 'approved').length
  const rejected = evaluated.length - approved

  const pieData = [
    { name: 'Aprovados', value: approved, fill: 'hsl(var(--primary))' },
    { name: 'Em Desenvolvimento', value: rejected, fill: 'hsl(var(--destructive))' },
  ]

  const pieConfig = {
    Aprovados: { label: 'Aprovados', color: 'hsl(var(--primary))' },
    'Em Desenvolvimento': { label: 'Em Desenvolvimento', color: 'hsl(var(--destructive))' },
  }

  const itemStats = useMemo(() => {
    const stats: Record<string, { total: number; count: number }> = {}
    evaluated.forEach((exam) => {
      if (exam.criteriaDetails) {
        Object.entries(exam.criteriaDetails).forEach(([key, val]) => {
          if (!stats[key]) stats[key] = { total: 0, count: 0 }
          stats[key].total += val.score
          stats[key].count += 1
        })
      }
    })
    return Object.entries(stats)
      .map(([name, data]) => ({ name, media: Number((data.total / data.count).toFixed(1)) }))
      .sort((a, b) => a.media - b.media)
  }, [evaluated])

  const barConfig = {
    media: { label: 'Nota Média', color: 'hsl(var(--primary))' },
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" /> Taxa de Aprovação
            </CardTitle>
            <CardDescription>
              Visão geral de alunos aprovados vs em desenvolvimento.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {evaluated.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground bg-slate-50 rounded-lg border border-dashed">
                Nenhuma avaliação concluída ainda.
              </div>
            ) : (
              <div className="h-[280px] w-full">
                <ChartContainer config={pieConfig} className="h-full w-full">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={90}
                      paddingAngle={3}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                  </PieChart>
                </ChartContainer>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary" /> Análise de Dificuldade
            </CardTitle>
            <CardDescription>
              Média de notas por item técnico (do menor para o maior).
            </CardDescription>
          </CardHeader>
          <CardContent>
            {itemStats.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground bg-slate-50 rounded-lg border border-dashed">
                Sem dados suficientes para análise.
              </div>
            ) : (
              <div className="h-[280px] w-full">
                <ChartContainer config={barConfig} className="h-full w-full">
                  <BarChart
                    data={itemStats}
                    layout="vertical"
                    margin={{ left: 0, right: 20, top: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" domain={[0, 10]} hide />
                    <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 11 }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar
                      dataKey="media"
                      fill="var(--color-media)"
                      radius={[0, 4, 4, 0]}
                      barSize={20}
                    >
                      {itemStats.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.media < 7 ? 'hsl(var(--destructive))' : 'hsl(var(--primary))'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <SpecialAttentionPanel scopedExams={exams} />
    </div>
  )
}
