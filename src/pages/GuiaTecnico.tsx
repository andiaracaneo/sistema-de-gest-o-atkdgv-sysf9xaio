import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PlayCircle, BookOpen } from 'lucide-react'

const GUIDE_DATA = [
  {
    category: 'Poomsae',
    items: [
      {
        id: 'p1',
        title: 'Taegeuk Il Jang (1º Poomsae)',
        desc: 'Representa o céu e o universo (Keon). Foco em bases fundamentais: Ap Seogi e Ap Kubi. O movimento é o princípio da criação de todas as coisas.',
        thumb: 'https://img.usecurling.com/p/600/400?q=taekwondo%20forms&color=blue',
      },
      {
        id: 'p2',
        title: 'Taegeuk I Jang (2º Poomsae)',
        desc: 'Representa a alegria (Tae). Os movimentos devem ser executados com firmeza e suavidade, demonstrando controle interior.',
        thumb: 'https://img.usecurling.com/p/600/400?q=poomsae&color=gray',
      },
      {
        id: 'p3',
        title: 'Taegeuk Sam Jang (3º Poomsae)',
        desc: 'Representa o fogo e o sol (Ri). Apresenta a defesa com a faca da mão e sequências rápidas de ataque.',
        thumb: 'https://img.usecurling.com/p/600/400?q=martial%20arts&color=red',
      },
    ],
  },
  {
    category: 'Chagi (Chutes)',
    items: [
      {
        id: 'c1',
        title: 'Ap Chagi (Chute Frontal)',
        desc: 'Chute frontal básico e essencial. Deve atingir o alvo com a parte da frente da planta do pé (Ap Chuk). Mantenha o joelho alto na puxada.',
        thumb: 'https://img.usecurling.com/p/600/400?q=front%20kick',
      },
      {
        id: 'c2',
        title: 'Dollyo Chagi (Chute Semicircular)',
        desc: 'O chute mais utilizado em combate. Gire bem o pé de apoio e o quadril para ganhar potência e alcance.',
        thumb: 'https://img.usecurling.com/p/600/400?q=roundhouse%20kick',
      },
      {
        id: 'c3',
        title: 'Yeop Chagi (Chute Lateral)',
        desc: 'Chute lateral forte. A força vem da alavanca do quadril empurrando a faca do pé (Bal Nal) em direção ao alvo.',
        thumb: 'https://img.usecurling.com/p/600/400?q=side%20kick',
      },
    ],
  },
]

export default function GuiaTecnico() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-10 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        <div className="bg-primary/10 p-3 rounded-xl">
          <BookOpen className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-800">
            Guia Técnico e Vídeos
          </h2>
          <p className="text-muted-foreground mt-1">
            Aperfeiçoe seus movimentos treinando em casa com nossos vídeos de referência.
          </p>
        </div>
      </div>

      <Tabs defaultValue="Poomsae" className="w-full">
        <TabsList className="grid w-full sm:w-auto sm:inline-grid grid-cols-2 mb-6 h-12">
          {GUIDE_DATA.map((cat) => (
            <TabsTrigger
              key={cat.category}
              value={cat.category}
              className="text-base font-medium px-8"
            >
              {cat.category}
            </TabsTrigger>
          ))}
        </TabsList>

        {GUIDE_DATA.map((cat) => (
          <TabsContent key={cat.category} value={cat.category} className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.items.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden group hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <Dialog>
                    <DialogTrigger asChild>
                      <div className="relative cursor-pointer overflow-hidden">
                        <AspectRatio ratio={16 / 9} className="bg-slate-100">
                          <img
                            src={item.thumb}
                            alt={item.title}
                            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center">
                            <PlayCircle className="w-16 h-16 text-white/90 group-hover:text-white group-hover:scale-110 transition-all drop-shadow-md" />
                          </div>
                        </AspectRatio>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-4xl p-0 overflow-hidden bg-black border-none shadow-2xl">
                      <DialogHeader className="sr-only">
                        <DialogTitle>{item.title}</DialogTitle>
                        <DialogDescription>Vídeo demonstrativo do movimento.</DialogDescription>
                      </DialogHeader>
                      <div className="relative w-full aspect-video bg-black flex items-center justify-center">
                        {/* Simulated video playback for training */}
                        <video
                          src="https://www.w3schools.com/html/mov_bbb.mp4"
                          controls
                          autoPlay
                          className="w-full h-full outline-none"
                          poster={item.thumb}
                        >
                          Seu navegador não suporta a tag de vídeo.
                        </video>
                      </div>
                      <div className="p-4 bg-slate-900 text-white">
                        <h3 className="font-bold text-lg">{item.title}</h3>
                        <p className="text-slate-300 text-sm mt-1">{item.desc}</p>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <CardHeader className="p-5">
                    <CardTitle className="text-lg text-slate-800 leading-tight group-hover:text-primary transition-colors">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3 mt-2 leading-relaxed text-sm">
                      {item.desc}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
