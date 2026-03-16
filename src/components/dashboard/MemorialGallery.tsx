import { useState } from 'react'
import { useAppStore } from '@/stores/useAppStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { MemoryCategory } from '@/types'
import { toast } from '@/hooks/use-toast'
import { Camera, Image as ImageIcon, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function MemorialGallery() {
  const { user, addMemory } = useAppStore()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<MemoryCategory>('Exame de Faixa')
  const [file, setFile] = useState<File | null>(null)

  if (!user) return null

  const memories = user.memories || []

  const handleUpload = () => {
    if (!title || !file) return
    const url = URL.createObjectURL(file)
    addMemory(user.id, {
      title,
      category,
      url,
      date: new Date().toISOString(),
    })
    toast({ title: 'Foto salva!', description: 'Sua lembrança foi adicionada ao memorial.' })
    setTitle('')
    setFile(null)
  }

  return (
    <div className="space-y-6">
      <Card className="border-indigo-100 shadow-sm bg-indigo-50/30">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-indigo-900">
            <Camera className="w-5 h-5 text-indigo-600" />
            Adicionar Nova Foto ao Memorial
          </CardTitle>
          <CardDescription className="text-indigo-700/80">
            Faça upload de fotos das suas entregas de faixa, exames e competições para relembrar seu
            progresso.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="space-y-2 flex-1 w-full">
            <Label className="text-slate-700">Título / Descrição</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Exame de Faixa Amarela"
              className="bg-white"
            />
          </div>
          <div className="space-y-2 w-full sm:w-48">
            <Label className="text-slate-700">Categoria</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as MemoryCategory)}>
              <SelectTrigger className="bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Exame de Faixa">Exame de Faixa</SelectItem>
                <SelectItem value="Entrega de Faixa">Entrega de Faixa</SelectItem>
                <SelectItem value="Competição">Competição</SelectItem>
                <SelectItem value="Outros">Outros</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 w-full sm:w-auto">
            <Label className="text-slate-700">Arquivo de Imagem</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="cursor-pointer bg-white"
            />
          </div>
          <Button onClick={handleUpload} disabled={!title || !file} className="w-full sm:w-auto">
            Salvar Memória
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-fade-in-up">
        {memories.length === 0 ? (
          <div className="col-span-full py-16 text-center text-muted-foreground border-2 border-dashed rounded-xl bg-white">
            <ImageIcon className="w-12 h-12 mx-auto text-slate-300 mb-3" />
            <p className="font-medium text-slate-600 text-lg">Seu memorial está vazio.</p>
            <p className="text-sm mt-1 max-w-sm mx-auto">
              Adicione fotos dos seus exames e cerimônias para celebrar suas conquistas!
            </p>
          </div>
        ) : (
          memories.map((m) => (
            <Card
              key={m.id}
              className="overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all border-slate-200"
            >
              <AspectRatio ratio={4 / 3} className="bg-slate-100 relative">
                <img
                  src={m.url}
                  alt={m.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </AspectRatio>
              <CardContent className="p-4 bg-white relative z-10">
                <Badge
                  className="absolute -top-3 left-4 shadow-sm bg-indigo-600 hover:bg-indigo-700 border-none"
                  variant="secondary"
                >
                  {m.category}
                </Badge>
                <h3 className="font-bold text-slate-800 line-clamp-1 mt-1 text-lg" title={m.title}>
                  {m.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5 font-medium">
                  <Calendar className="w-3.5 h-3.5" />{' '}
                  {new Date(m.date).toLocaleDateString('pt-BR')}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
