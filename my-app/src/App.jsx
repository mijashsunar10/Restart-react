import { useState } from 'react'
import { Rocket, CheckCircle2 } from 'lucide-react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-blue-500/20 p-4 rounded-full">
            <Rocket className="w-12 h-12 text-blue-400 animate-bounce" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          React + Tailwind v4
        </h1>
        
        <p className="text-slate-400 text-center mb-8">
          Your modern development stack is ready!
        </p>

        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-lg border border-slate-700">
            <CheckCircle2 className="text-green-400 w-5 h-5" />
            <span className="text-sm">Tailwind v4 Setup</span>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-lg border border-slate-700">
            <CheckCircle2 className="text-green-400 w-5 h-5" />
            <span className="text-sm">Lucide Icons Working</span>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-lg border border-slate-700">
            <CheckCircle2 className="text-green-400 w-5 h-5" />
            <span className="text-sm">React State Active</span>
          </div>
        </div>

        <button
          onClick={() => setCount(count + 1)}
          className="w-full mt-8 bg-blue-600 hover:bg-blue-500 transition-colors py-3 rounded-xl font-semibold shadow-lg shadow-blue-900/20 active:scale-95"
        >
          Count is {count}
        </button>
      </div>
    </div>
  )
}

export default App
