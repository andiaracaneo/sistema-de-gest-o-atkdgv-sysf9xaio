import { useState } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { toast } from '@/hooks/use-toast'

const mockQuestions = [
  {
    id: 1,
    type: 'radio',
    text: 'O que significa a palavra Taekwondo?',
    options: [
      'Caminho dos pés e das mãos',
      'Arte marcial coreana',
      'Defesa pessoal',
      'Luta de contato',
    ],
    answer: 0,
  },
  {
    id: 2,
    type: 'radio',
    text: 'Qual a saudação usada ao entrar no Dojang?',
    options: ['Kiai', 'Kyong-ye', 'Charyot', 'Joon-bi'],
    answer: 1,
  },
  { id: 3, type: 'text', text: 'O que significa a palavra "Dojang"?' },
  {
    id: 4,
    type: 'radio',
    text: 'O que significa "Dobok"?',
    options: ['Uniforme de treino', 'Faixa', 'Área de luta', 'Grito de guerra'],
    answer: 0,
  },
  {
    id: 5,
    type: 'radio',
    text: 'Qual a tradução de "Charyot"?',
    options: ['Sentido / Atenção', 'Preparar', 'Saudação', 'Começar'],
    answer: 0,
  },
  {
    id: 6,
    type: 'radio',
    text: 'Qual a tradução de "Joon-bi"?',
    options: ['Preparar', 'Terminar', 'Pausar', 'Voltar'],
    answer: 0,
  },
  { id: 7, type: 'text', text: 'Descreva o significado da faixa branca.' },
  { id: 8, type: 'text', text: 'Quais são os princípios do Taekwondo?' },
  {
    id: 9,
    type: 'radio',
    text: 'Como se chama o chute frontal?',
    options: ['Ap Chagi', 'Dollyo Chagi', 'Yeop Chagi', 'Naeryo Chagi'],
    answer: 0,
  },
  {
    id: 10,
    type: 'radio',
    text: 'Como se chama o chute semicircular?',
    options: ['Ap Chagi', 'Dollyo Chagi', 'Yeop Chagi', 'Twi Chagi'],
    answer: 1,
  },
  {
    id: 11,
    type: 'radio',
    text: 'Qual o nome da base de caminhada (curta)?',
    options: ['Ap Seogi', 'Ap Kubi', 'Juchum Seogi', 'Dwit Kubi'],
    answer: 0,
  },
  {
    id: 12,
    type: 'radio',
    text: 'Qual o nome da base longa?',
    options: ['Ap Kubi', 'Ap Seogi', 'Moa Seogi', 'Hakdari Seogi'],
    answer: 0,
  },
  { id: 13, type: 'text', text: 'Recite o Juramento do Taekwondo.' },
  {
    id: 14,
    type: 'radio',
    text: 'Em que país o Taekwondo foi criado?',
    options: ['Coreia do Sul', 'Japão', 'China', 'Tailândia'],
    answer: 0,
  },
  {
    id: 15,
    type: 'radio',
    text: 'Qual é o alvo do soco "Momtong Jireugi"?',
    options: ['Rosto', 'Tronco (peito/abdômen)', 'Baixo ventre', 'Pernas'],
    answer: 1,
  },
]

export default function ExameTeorico() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { exams, user, submitTheory } = useAppStore()

  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<Record<number, any>>({})
  const [finished, setFinished] = useState(false)

  if (!user) return null
  const exam = exams.find((e) => e.id === id)

  // Scoping: student can only take their own exam
  if (user.role === 'student' && exam?.studentId !== user.id) {
    return <Navigate to="/exames" replace />
  }

  const handleNext = () => {
    if (currentQ < mockQuestions.length - 1) {
      setCurrentQ((prev) => prev + 1)
    } else {
      setFinished(true)
    }
  }

  const handleFinish = () => {
    submitTheory(id as string, 85)
    toast({ title: 'Prova enviada!', description: 'Aguarde a avaliação prática do seu professor.' })
    navigate('/exames')
  }

  const q = mockQuestions[currentQ]
  const progress = (currentQ / mockQuestions.length) * 100

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto mt-10">
        <Card className="text-center py-10">
          <CardHeader>
            <CardTitle className="text-2xl">Trabalho Teórico Concluído!</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-6">
              Suas respostas foram enviadas com sucesso para avaliação.
            </p>
            <Button onClick={handleFinish} size="lg">
              Retornar aos Exames
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium">
          <span>
            Questão {currentQ + 1} de {mockQuestions.length}
          </span>
          <span>Tempo restante: 45:00</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="min-h-[400px] flex flex-col">
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed">{q.text}</CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          {q.type === 'radio' ? (
            <RadioGroup
              value={answers[q.id]?.toString()}
              onValueChange={(val) => setAnswers((prev) => ({ ...prev, [q.id]: parseInt(val) }))}
              className="space-y-4 mt-4"
            >
              {q.options?.map((opt, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-3 border p-4 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <RadioGroupItem value={idx.toString()} id={`r-${idx}`} />
                  <Label htmlFor={`r-${idx}`} className="text-base flex-1 cursor-pointer">
                    {opt}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          ) : (
            <Textarea
              className="min-h-[200px] mt-4 text-base"
              placeholder="Digite sua resposta aqui..."
              value={answers[q.id] || ''}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
            />
          )}
        </CardContent>
        <CardFooter className="flex justify-between border-t bg-slate-50 p-6">
          <Button
            variant="outline"
            disabled={currentQ === 0}
            onClick={() => setCurrentQ((prev) => prev - 1)}
          >
            Anterior
          </Button>
          <Button onClick={handleNext}>
            {currentQ === mockQuestions.length - 1 ? 'Finalizar Prova' : 'Próxima'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
