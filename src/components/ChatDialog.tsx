import { useState, useEffect, useRef } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/stores/useAppStore'
import { User, ChatContext } from '@/types'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Send } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ChatDialog({
  open,
  onOpenChange,
  otherUser,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  otherUser: User | null
}) {
  const { user, messages, sendMessage, markMessagesAsRead } = useAppStore()
  const [content, setContent] = useState('')
  const [context, setContext] = useState<ChatContext>('Geral')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && user && otherUser) {
      markMessagesAsRead(otherUser.id, user.id)
    }
  }, [open, user, otherUser, messages, markMessagesAsRead])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  if (!user || !otherUser) return null

  const chatMsgs = messages
    .filter(
      (m) =>
        (m.senderId === user.id && m.receiverId === otherUser.id) ||
        (m.senderId === otherUser.id && m.receiverId === user.id),
    )
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    sendMessage(user.id, otherUser.id, content, context)
    setContent('')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] h-[550px] flex flex-col p-4">
        <DialogHeader className="pb-2 border-b">
          <DialogTitle className="text-base">Chat: {otherUser.name}</DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto pr-2 space-y-4 py-4" ref={scrollRef}>
          {chatMsgs.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground mt-10">
              Nenhuma mensagem. Inicie a conversa!
            </p>
          ) : (
            chatMsgs.map((m) => {
              const isMe = m.senderId === user.id
              return (
                <div
                  key={m.id}
                  className={cn(
                    'flex flex-col max-w-[85%]',
                    isMe ? 'ml-auto items-end' : 'mr-auto items-start',
                  )}
                >
                  <div className="text-[10px] text-muted-foreground mb-1">{m.context}</div>
                  <div
                    className={cn(
                      'rounded-lg px-3 py-2 text-sm',
                      isMe ? 'bg-primary text-primary-foreground' : 'bg-muted',
                    )}
                  >
                    {m.content}
                  </div>
                </div>
              )
            })
          )}
        </div>
        <form onSubmit={handleSend} className="flex flex-col gap-2 pt-3 border-t mt-auto">
          <Select value={context} onValueChange={(v: ChatContext) => setContext(v)}>
            <SelectTrigger className="h-8 text-xs">
              <SelectValue placeholder="Contexto" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Geral">Geral</SelectItem>
              <SelectItem value="Dúvidas sobre Treinos">Dúvidas sobre Treinos</SelectItem>
              <SelectItem value="Exames de Faixa">Exames de Faixa</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex gap-2">
            <Input
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Mensagem..."
              className="flex-1 h-9"
            />
            <Button type="submit" size="icon" className="h-9 w-9">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
