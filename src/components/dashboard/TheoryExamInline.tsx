import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { amarelaQuestions } from './TheoryQuestions'

export function TheoryExamInline({
  examId,
  onComplete,
}: {
  examId: string
  onComplete: () => void
}) {
  const { submitTheory } = useAppStore()
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<Record<number, any>>({})

  const handleNext = () => {
    if (currentQ < amarelaQuestions.length - 1) {
      setCurrentQ((prev) => prev + 1)
    } else {
      let correctCount = 0
      amarelaQuestions.forEach((q) => {
        const ans = answers[q.id]
        if (q.type === 'radio' && ans === q.answer) {
          correctCount++
        } else if (q.type === 'checkbox' && Array.isArray(ans) && Array.isArray(q.answer)) {
          if (ans.length === q.answer.length && ans.every((a) => q.answer.includes(a as never))) {
            correctCount++
          }
        } else if (q.type === 'text' && ans?.trim()) {
          correctCount++
        }
      })
      const score = Math.round((correctCount / amarelaQuestions.length) * 100)
      submitTheory(examId, score, answers)
      onComplete()
    }
  }

  const q = amarelaQuestions[currentQ]
  const progress = (currentQ / amarelaQuestions.length) * 100

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="mb-6 space-y-2">
        <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
          <span>Missão Final (Teórica)</span>
          <span>
            Questão {currentQ + 1} de {amarelaQuestions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2 bg-slate-100 [&>div]:bg-indigo-600" />
      </div>

      <div className="min-h-[220px]">
        <h4 className="text-lg font-bold text-slate-800 leading-relaxed mb-4">{q.text}</h4>

        {q.type === 'radio' && (
          <RadioGroup
            value={answers[q.id]?.toString()}
            onValueChange={(val) => setAnswers((prev) => ({ ...prev, [q.id]: parseInt(val) }))}
            className="space-y-3"
          >
            {q.options?.map((opt, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-3 border p-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RadioGroupItem
                  value={idx.toString()}
                  id={`r-${idx}`}
                  className="text-indigo-600 border-indigo-300"
                />
                <Label htmlFor={`r-${idx}`} className="text-sm font-medium flex-1 cursor-pointer">
                  {opt}
                </Label>
              </div>
            ))}
          </RadioGroup>
        )}

        {q.type === 'checkbox' && (
          <div className="space-y-3">
            {q.options?.map((opt, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-3 border p-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <Checkbox
                  id={`c-${idx}`}
                  checked={(answers[q.id] || []).includes(idx)}
                  className="data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600 border-indigo-300"
                  onCheckedChange={(c) => {
                    const curr = answers[q.id] || []
                    if (c) setAnswers((prev) => ({ ...prev, [q.id]: [...curr, idx] }))
                    else
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: curr.filter((v: number) => v !== idx),
                      }))
                  }}
                />
                <Label htmlFor={`c-${idx}`} className="text-sm font-medium flex-1 cursor-pointer">
                  {opt}
                </Label>
              </div>
            ))}
          </div>
        )}

        {q.type === 'text' && (
          <Textarea
            className="min-h-[120px] text-sm resize-none focus-visible:ring-indigo-500"
            placeholder="Digite sua resposta descritiva aqui..."
            value={answers[q.id] || ''}
            onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
          />
        )}
      </div>

      <div className="mt-8 flex justify-between pt-4 border-t border-slate-100">
        <Button
          variant="outline"
          disabled={currentQ === 0}
          onClick={() => setCurrentQ((prev) => prev - 1)}
        >
          Anterior
        </Button>
        <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={handleNext}>
          {currentQ === amarelaQuestions.length - 1 ? 'Enviar Prova' : 'Próxima'}
        </Button>
      </div>
    </div>
  )
}
