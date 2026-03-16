import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { ExamRecord } from '@/types'
import { amarelaQuestions } from './TheoryQuestions'
import { Check, X } from 'lucide-react'

export function ExamMirrorDialog({
  exam,
  children,
}: {
  exam: ExamRecord
  children: React.ReactNode
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-slate-800 border-b pb-4">
            Espelho da Prova - {exam.studentName} ({exam.targetBelt})
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          <div className="flex justify-between items-center bg-indigo-50 p-4 sm:p-5 rounded-xl border border-indigo-100">
            <span className="font-bold text-indigo-900 text-base sm:text-lg">
              Nota Final (Teórica):
            </span>
            <span className="text-2xl sm:text-3xl font-black text-indigo-600">
              {exam.theoreticalScore || 0}%
            </span>
          </div>

          <div className="bg-amber-50 text-amber-800 p-4 rounded-lg text-sm font-medium border border-amber-200 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center bg-amber-100 rounded-full shrink-0">
              <Check className="h-5 w-5 text-amber-600" />
            </span>
            Esta prova já foi submetida e seu resultado é imutável. Modo Somente Leitura.
          </div>

          <div className="space-y-4">
            {amarelaQuestions.map((q, idx) => {
              const ans = exam.theoreticalAnswers?.[q.id]
              let isCorrect = false
              if (q.type === 'radio') isCorrect = ans === q.answer
              else if (q.type === 'checkbox')
                isCorrect =
                  Array.isArray(ans) &&
                  Array.isArray(q.answer) &&
                  ans.length === q.answer.length &&
                  ans.every((a) => q.answer.includes(a as never))
              else if (q.type === 'text') isCorrect = !!ans

              return (
                <div
                  key={q.id}
                  className="border border-slate-200 rounded-xl p-4 sm:p-5 bg-white shadow-sm"
                >
                  <div className="flex gap-3 mb-4">
                    <div className="mt-0.5">
                      {isCorrect ? (
                        <div className="bg-green-100 p-1 rounded-full">
                          <Check className="w-4 h-4 text-green-600" />
                        </div>
                      ) : (
                        <div className="bg-red-100 p-1 rounded-full">
                          <X className="w-4 h-4 text-red-600" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800 text-sm sm:text-base leading-snug">
                        {idx + 1}. {q.text}
                      </h4>
                    </div>
                  </div>

                  <div className="pl-9 space-y-3">
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
                        Sua Resposta:
                      </span>
                      {q.type === 'radio' && (
                        <p
                          className={`text-sm font-medium ${isCorrect ? 'text-green-700' : 'text-red-600'}`}
                        >
                          {ans !== undefined ? q.options?.[ans as number] : 'Não respondida'}
                        </p>
                      )}
                      {q.type === 'checkbox' && (
                        <ul className="list-disc pl-4 text-sm font-medium text-slate-700">
                          {Array.isArray(ans) && ans.length > 0 ? (
                            ans.map((a: number) => (
                              <li key={a} className={isCorrect ? 'text-green-700' : 'text-red-600'}>
                                {q.options?.[a]}
                              </li>
                            ))
                          ) : (
                            <li className="text-red-600 list-none">Não respondida</li>
                          )}
                        </ul>
                      )}
                      {q.type === 'text' && (
                        <p className="text-sm font-medium text-slate-700 whitespace-pre-wrap">
                          {ans || 'Não respondida'}
                        </p>
                      )}
                    </div>

                    {!isCorrect && q.type !== 'text' && (
                      <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                        <span className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1 block">
                          Gabarito Correto:
                        </span>
                        {q.type === 'radio' && (
                          <p className="text-sm font-medium text-green-800">
                            {q.options?.[q.answer as number]}
                          </p>
                        )}
                        {q.type === 'checkbox' && (
                          <ul className="list-disc pl-4 text-sm font-medium text-green-800">
                            {(q.answer as number[]).map((a) => (
                              <li key={a}>{q.options?.[a]}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
