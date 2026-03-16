import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Star, Zap, CheckCircle, Shield } from 'lucide-react'

export function LittleMasterMissions() {
  return (
    <Card className="border-4 border-amber-300 rounded-3xl overflow-hidden shadow-xl bg-gradient-to-b from-amber-50 to-orange-50/50">
      <CardHeader className="bg-amber-400 pb-6 pt-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-20 -mr-6 -mt-6">
          <Shield className="w-32 h-32 text-amber-900" />
        </div>
        <CardTitle className="text-3xl sm:text-4xl font-black text-amber-900 tracking-wider uppercase drop-shadow-md relative z-10">
          🌟 Pequeno Mestre 🌟
        </CardTitle>
        <p className="text-amber-800 font-bold mt-2 relative z-10">
          Complete missões para ganhar energia!
        </p>
      </CardHeader>
      <CardContent className="pt-8 space-y-8 px-4 sm:px-8 pb-10">
        <div className="flex flex-col items-center bg-white p-6 rounded-2xl border-4 border-amber-200 shadow-sm relative -mt-12 z-20">
          <span className="font-black text-amber-700 mb-3 uppercase text-sm tracking-widest bg-amber-100 px-4 py-1 rounded-full">
            Seu Nível de Energia
          </span>
          <div className="flex gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative">
                <Star className="w-14 h-14 sm:w-16 sm:h-16 text-slate-200 fill-slate-100" />
                <Star
                  className={`w-14 h-14 sm:w-16 sm:h-16 text-yellow-500 fill-yellow-400 absolute top-0 left-0 drop-shadow-md ${i <= 2 ? 'animate-pulse' : 'opacity-0'}`}
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-black text-amber-900 text-xl flex items-center gap-2">
            <Zap className="w-6 h-6 text-orange-500 fill-orange-500" />
            Missões do Dia:
          </h4>
          {[
            { id: 1, title: 'Praticar base Ap Kubi 10 vezes', done: true, points: 10 },
            { id: 2, title: 'Amarrar a faixa sozinho', done: true, points: 15 },
            { id: 3, title: 'Fazer o alongamento da borboleta', done: false, points: 10 },
            { id: 4, title: 'Responder ao Quiz do Dragão', done: false, points: 20 },
          ].map((m) => (
            <div
              key={m.id}
              className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl border-4 transition-all transform hover:scale-[1.01] ${m.done ? 'bg-green-100 border-green-400' : 'bg-white border-amber-200'}`}
            >
              {m.done ? (
                <div className="bg-green-500 rounded-full p-1.5 shrink-0 shadow-sm">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
              ) : (
                <div className="bg-amber-100 rounded-full p-2 shrink-0 border-2 border-amber-300">
                  <Star className="w-7 h-7 text-amber-500 fill-amber-500" />
                </div>
              )}
              <div className="flex-1">
                <span
                  className={`font-black text-lg sm:text-xl block leading-tight ${m.done ? 'text-green-800 line-through opacity-70' : 'text-slate-800'}`}
                >
                  {m.title}
                </span>
                <span
                  className={`text-sm font-bold mt-1 inline-block ${m.done ? 'text-green-600' : 'text-orange-500'}`}
                >
                  +{m.points} pontos de energia
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
