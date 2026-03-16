import { useState } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { toast } from '@/hooks/use-toast'

const amarelaQuestions = [
  {
    id: 1,
    type: 'radio',
    text: 'Sabendo-se que a Mestra responsável pela equipe é a Manuela Feliz e ela atualmente é 6º DAN de Taekwondo, como se cumprimenta um mestre em coreano?',
    options: ['KYOSANIM KIUNHÊ', 'DJOKIONIM KIUNHÊ', 'SABONIM KIUNHÊ', 'KWANDJANIM KIUNHÊ'],
    answer: 2,
  },
  {
    id: 2,
    type: 'radio',
    text: 'Qual é a ordem correta da hierarquia (maior para o menor) do Taekwondo?',
    options: [
      'Kwandjanim - Sabonim - Kyosanim - Djokionim',
      'Sabonim - Kwandjanim - Kyosanim - Djokionim',
      'Djokionim - Kyosanim - Sabonim - Kwandjanim',
      'Kwandjanim - Kyosanim - Sabonim - Djokionim',
    ],
    answer: 0,
  },
  {
    id: 3,
    type: 'radio',
    text: 'Qual é o significado da Faixa Amarela?',
    options: ['Céu e Luz', 'Trovão e Vento', 'Fogo e Ar', 'Lago'],
    answer: 0,
  },
  {
    id: 4,
    type: 'radio',
    text: 'Marque a alternativa FALSA em relação ao Poomsae.',
    options: [
      'Melhora a concentração',
      'Desenvolve o equilíbrio',
      'Melhora no paladar',
      'Aprimora a técnica',
    ],
    answer: 2,
  },
  {
    id: 5,
    type: 'radio',
    text: 'Assinale a alternativa referente ao PRÓXIMO movimento do Poomsae TAEGUK IL JANG (após o Joon-bi).',
    options: [
      'Defesa embaixo (Arae Makgo) para a esquerda',
      'Soco no meio (Momtong Jireugi)',
      'Defesa em cima (Olgul Makgo)',
      'Chute frontal (Ap Chagi)',
    ],
    answer: 0,
  },
  {
    id: 6,
    type: 'radio',
    text: 'Quantos movimentos possui o TAEGUK IL JANG?',
    options: ['16', '14', '18', '20'],
    answer: 3,
  },
  {
    id: 7,
    type: 'checkbox',
    text: 'Marque quais SÃO as técnicas de Defesa e Ataque da Faixa Amarela (Duas respostas corretas).',
    options: ['Arae Makgo', 'Momtong Jireugi', 'Olgul Makgo', 'Sonnal Mok Chigi'],
    answer: [0, 1],
  },
  {
    id: 8,
    type: 'radio',
    text: 'Qual é a tradução correta de MONTONG AN MAKGO?',
    options: [
      'Defesa para dentro com a mão contrária da perna',
      'Defesa embaixo',
      'Defesa em cima',
      'Soco no rosto',
    ],
    answer: 0,
  },
  { id: 9, type: 'text', text: 'Descreva a aplicação - AP SEOGI, ARAE MAKGO...' },
  { id: 10, type: 'text', text: 'Escreva a pronúncia correta da defesa de tronco para fora.' },
  { id: 11, type: 'text', text: 'Descreva a aplicação - AP GUBI, ARAE MAKGO...' },
  {
    id: 12,
    type: 'checkbox',
    text: 'Marque quais SÃO os chutes da Faixa Amarela (Duas respostas corretas).',
    options: ['Ap Chagi', 'Dollyo Chagi', 'Naeryo Chagi', 'Bandal Chagi'],
    answer: [0, 1],
  },
  { id: 13, type: 'text', text: 'Descreva a aplicação - DWIT BAL, TIGO CHAGI' },
  { id: 14, type: 'text', text: 'Escreva a tradução - TTWIEO DWIT BAL, AP CHAGI' },
  { id: 15, type: 'text', text: 'Descreva a aplicação - AP BAL, AP CHAGO...' },
  { id: 16, type: 'text', text: 'Escreva a pronúncia - AP BAL, MIREO CHAGO...' },
  {
    id: 17,
    type: 'radio',
    text: 'Sambo Gyeorugi - Quantidade de Ataques:',
    options: ['1', '3', '4', '2'],
    answer: 2,
  },
  {
    id: 18,
    type: 'radio',
    text: 'Movimentos do Sambo Gyeorugi:',
    options: ['1', '1º ao 3º', '3º', '1º ao 5º'],
    answer: 3,
  },
  {
    id: 19,
    type: 'radio',
    text: 'Duração da Luta:',
    options: ['02 rds/02 min', '03 rds/03 min', '03 rds/02 min', '02 rds/03 min'],
    answer: 2,
  },
  { id: 20, type: 'text', text: 'Reflexão Pessoal sobre o Taekwondo:' },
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

  if (user.role === 'student' && exam?.studentId !== user.id) {
    return <Navigate to="/exames" replace />
  }

  const questions = amarelaQuestions // Dynamic load based on exam.targetBelt could go here

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((prev) => prev + 1)
    } else {
      setFinished(true)
    }
  }

  const handleFinish = () => {
    submitTheory(id as string, 85)
    toast({
      title: 'Prova enviada!',
      description: 'Aguardando Exame Prático Presencial com a Mestra.',
    })
    navigate('/exames')
  }

  const q = questions[currentQ]
  const progress = (currentQ / questions.length) * 100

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
            Questão {currentQ + 1} de {questions.length}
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
                  className="flex items-center space-x-3 border p-4 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <RadioGroupItem value={idx.toString()} id={`r-${idx}`} />
                  <Label htmlFor={`r-${idx}`} className="text-base flex-1 cursor-pointer">
                    {opt}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          ) : q.type === 'checkbox' ? (
            <div className="space-y-4 mt-4">
              {q.options?.map((opt, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-3 border p-4 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <Checkbox
                    id={`c-${idx}`}
                    checked={(answers[q.id] || []).includes(idx)}
                    onCheckedChange={(c) => {
                      const curr = answers[q.id] || []
                      if (c) {
                        setAnswers((prev) => ({ ...prev, [q.id]: [...curr, idx] }))
                      } else {
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]: curr.filter((v: number) => v !== idx),
                        }))
                      }
                    }}
                  />
                  <Label htmlFor={`c-${idx}`} className="text-base flex-1 cursor-pointer">
                    {opt}
                  </Label>
                </div>
              ))}
            </div>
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
            {currentQ === questions.length - 1 ? 'Finalizar Prova' : 'Próxima'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
