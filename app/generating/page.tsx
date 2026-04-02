"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Check, Circle, Loader2, Wand2 } from "lucide-react"

interface Step { id: number; text: string; status: "completed" | "in-progress" | "waiting" }

const initialSteps: Step[] = [
  { id: 1, text: "分析需求描述", status: "completed" },
  { id: 2, text: "识别关键要素", status: "in-progress" },
  { id: 3, text: "匹配相似场景模板", status: "waiting" },
  { id: 4, text: "生成技能逻辑", status: "waiting" },
  { id: 5, text: "优化可执行性", status: "waiting" },
]

export default function GeneratingPage() {
  const [steps, setSteps] = useState<Step[]>(initialSteps)
  const [remainingTime, setRemainingTime] = useState(15)
  const [progress, setProgress] = useState(20)
  const router = useRouter()

  useEffect(() => {
    const interval = setInterval(() => {
      setSteps(prev => {
        const idx = prev.findIndex(s => s.status === "in-progress")
        if (idx === -1 || idx >= prev.length - 1) return prev
        return prev.map((step, i) => {
          if (i === idx) return { ...step, status: "completed" as const }
          if (i === idx + 1) return { ...step, status: "in-progress" as const }
          return step
        })
      })
      setProgress(prev => Math.min(prev + 20, 100))
      setRemainingTime(prev => Math.max(prev - 3, 0))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => router.push("/skill/demo"), 1000)
      return () => clearTimeout(timer)
    }
  }, [progress, router])

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4 pt-24">
      <div className="w-full max-w-[500px] flex flex-col items-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-xl animate-pulse" />
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center border border-cyan-500/30">
            <Wand2 className="w-10 h-10 text-cyan-400 animate-spin [animation-duration:3s]" />
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-white mb-8 text-center">正在为你生成技能...</h1>
        <div className="w-full space-y-3 mb-8">
          {steps.map((step) => (
            <div key={step.id} className={`flex items-center gap-3 p-4 rounded-xl transition-all duration-500 ${step.status === "in-progress" ? "bg-[#1a1a2e] border border-cyan-500/30" : step.status === "completed" ? "bg-[#12121a]" : "opacity-50"}`}>
              <div className="flex-shrink-0">
                {step.status === "completed" && <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center"><Check className="w-4 h-4 text-emerald-400" /></div>}
                {step.status === "in-progress" && <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center animate-pulse"><Loader2 className="w-4 h-4 text-cyan-400 animate-spin" /></div>}
                {step.status === "waiting" && <div className="w-6 h-6 rounded-full bg-gray-700/50 flex items-center justify-center"><Circle className="w-4 h-4 text-gray-500" /></div>}
              </div>
              <span className={`text-sm ${step.status === "in-progress" ? "text-white font-medium" : step.status === "completed" ? "text-gray-400" : "text-gray-500"}`}>{step.text}</span>
            </div>
          ))}
        </div>
        <div className="w-full h-1 bg-[#1a1a2e] rounded-full overflow-hidden mb-4">
          <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000 ease-out relative" style={{ width: `${progress}%` }}>
            <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]" />
          </div>
        </div>
        <p className="text-sm text-gray-400">预计还需 <span className="text-cyan-400 font-medium">{remainingTime}</span> 秒</p>
      </div>
    </div>
  )
}
