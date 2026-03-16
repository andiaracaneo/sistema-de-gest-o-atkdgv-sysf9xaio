import { useAppStore } from '@/stores/useAppStore'
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { PlayCircle, BookOpen, FileText, Download } from 'lucide-react'
import { GuideCategory } from '@/types'

const CATEGORIES: GuideCategory[] = ['Poomsae', 'Luta', 'Defesa Pessoal']

export default function GuiaTecnico() {
  const { technicalGuides } = useAppStore()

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
            Aperfeiçoe seus movimentos treinando em casa com nossos vídeos de referência e
            apostilas.
          </p>
        </div>
      </div>

      <Tabs defaultValue="Poomsae" className="w-full">
        <TabsList className="grid w-full sm:w-auto sm:inline-grid grid-cols-3 mb-6 h-12">
          {CATEGORIES.map((cat) => (
            <TabsTrigger key={cat} value={cat} className="text-base font-medium px-6">
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>

        {CATEGORIES.map((cat) => {
          const items = technicalGuides.filter((g) => g.category === cat)
          return (
            <TabsContent key={cat} value={cat} className="space-y-6 mt-0">
              {items.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 border border-dashed rounded-xl">
                  <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 font-medium">
                    Nenhum material cadastrado nesta categoria.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <Card
                      key={item.id}
                      className="overflow-hidden group hover:border-primary/40 hover:shadow-lg transition-all flex flex-col"
                    >
                      {item.type === 'video' ? (
                        <Dialog>
                          <DialogTrigger asChild>
                            <div className="relative cursor-pointer overflow-hidden">
                              <AspectRatio ratio={16 / 9} className="bg-slate-100">
                                <img
                                  src={
                                    item.thumb ||
                                    'https://img.usecurling.com/p/600/400?q=martial%20arts&color=gray'
                                  }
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
                              <DialogDescription>
                                Vídeo demonstrativo do movimento.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="relative w-full aspect-video bg-black flex items-center justify-center">
                              <video
                                src={item.url}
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
                              <p className="text-slate-300 text-sm mt-1">{item.description}</p>
                            </div>
                          </DialogContent>
                        </Dialog>
                      ) : (
                        <div className="relative overflow-hidden bg-blue-50/50 p-6 flex items-center justify-center border-b border-slate-100 h-48">
                          <FileText className="w-16 h-16 text-blue-500 drop-shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" />
                        </div>
                      )}

                      <CardHeader className="p-5 flex-1">
                        <CardTitle className="text-lg text-slate-800 leading-tight group-hover:text-primary transition-colors">
                          {item.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-3 mt-2 leading-relaxed text-sm">
                          {item.description}
                        </CardDescription>
                      </CardHeader>
                      {item.type === 'pdf' && (
                        <div className="p-5 pt-0 mt-auto">
                          <Button
                            asChild
                            variant="outline"
                            className="w-full gap-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800"
                          >
                            <a href={item.url} download target="_blank" rel="noreferrer">
                              <Download className="w-4 h-4" /> Baixar PDF
                            </a>
                          </Button>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  )
}
