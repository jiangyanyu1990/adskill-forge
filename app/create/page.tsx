"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Home, ChevronRight, Sparkles, TrendingUp, ArrowUpRight } from "lucide-react"

const scenarioTags = ["提升转化率", "降低CPC", "素材优化", "冷启动加速", "老计划拯救", "预算智能分配"]
const industryTags = ["游戏", "电商", "教育", "金融", "旅游", "本地生活"]

const successCases = [
  { title: "游戏行业智能出价", metric: "CTR提升32%", description: "通过实时监控转化成本，自动调整出价策略。" },
  { title: "电商素材轮换策略", metric: "CPC降低28%", description: "智能识别素材疲劳周期，自动切换备用素材。" },
  { title: "教育行业冷启动加速", metric: "起量速度提升45%", description: "快速定位优质人群，缩短新计划学习周期。" },
]

export default function CreateSkillPage() {
  const [skillName, setSkillName] = useState("")
  const [description, setDescription] = useState("")
  const [selectedScenarios, setSelectedScenarios] = useState<string[]>([])
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleScenarioClick = (tag: string) => {
    setSelectedScenarios(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])
  }

  const handleIndustryClick = (tag: string) => {
    setSelectedIndustries(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])
  }

  const handleSubmit = () => {
    if (!skillName || !description) return
    setIsLoading(true)
    setTimeout(() => {
      router.push("/generating")
    }, 500)
  }

  return (
    <div className="min-h-screen bg-[#0f0f11] text-white pt-24">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* 面包屑 */}
        <div className="mb-8 flex items-center gap-2 text-sm">
          <Link href="/" className="flex items-center gap-1.5 text-zinc-400 hover:text-white"><Home className="size-4" />首页</Link>
          <ChevronRight className="size-4 text-zinc-600" />
          <span className="text-white">创建新技能</span>
        </div>

        <div className="mb-8 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
            <Sparkles className="size-5 text-white" />
          </div>
          <h1 className="text-2xl font-semibold text-white sm:text-3xl">描述你想要的技能</h1>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex-1 lg:max-w-[680px]">
            <div className="rounded-2xl border border-zinc-800 bg-[#1a1a2e] p-6 sm:p-8">
              <div className="mb-6">
                <label htmlFor="skill-name" className="mb-2 block text-sm font-medium text-zinc-300">技能名称</label>
                <input id="skill-name" type="text" placeholder="给技能起个名字" value={skillName} onChange={(e) => setSkillName(e.target.value)}
                  className="h-12 w-full rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20" />
              </div>

              <div className="mb-6">
                <label htmlFor="description" className="mb-2 block text-sm font-medium text-zinc-300">需求描述</label>
                <textarea id="description" placeholder="例如：当广告点击率连续3天下降时，自动调整出价并更换备用素材..." value={description} onChange={(e) => setDescription(e.target.value)} rows={6}
                  className="min-h-[160px] w-full resize-none rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20" />
              </div>

              <div className="mb-6">
                <label className="mb-3 block text-sm font-medium text-zinc-300">高频场景</label>
                <div className="flex flex-wrap gap-2">
                  {scenarioTags.map((tag) => (
                    <button key={tag} onClick={() => handleScenarioClick(tag)}
                      className={`rounded-full border px-4 py-2 text-sm transition-all ${selectedScenarios.includes(tag) ? "border-blue-500/50 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white" : "border-zinc-700 bg-zinc-800/50 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300"}`}>
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <label className="mb-3 block text-sm font-medium text-zinc-300">适用行业 <span className="text-xs text-zinc-500">（可多选）</span></label>
                <div className="flex flex-wrap gap-2">
                  {industryTags.map((tag) => (
                    <button key={tag} onClick={() => handleIndustryClick(tag)}
                      className={`rounded-lg border px-4 py-2 text-sm transition-all ${selectedIndustries.includes(tag) ? "border-purple-500/50 bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-white" : "border-zinc-700 bg-zinc-800/50 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300"}`}>
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-4">
                <Link href="/" className="rounded-lg border border-zinc-700 bg-transparent px-6 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-zinc-300 transition-colors">取消</Link>
                <button onClick={handleSubmit} disabled={isLoading || !skillName || !description}
                  className="relative rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 transition-all">
                  {isLoading ? "提交中..." : <><Sparkles className="mr-2 inline-block size-4" />生成技能</>}
                </button>
              </div>
            </div>
          </div>

          <aside className="hidden lg:block lg:w-80">
            <div className="sticky top-24">
              <div className="mb-4 flex items-center gap-2">
                <TrendingUp className="size-5 text-zinc-400" />
                <h2 className="text-lg font-medium text-white">参考案例</h2>
              </div>
              <div className="space-y-4">
                {successCases.map((caseItem, index) => (
                  <div key={index} className="rounded-xl border border-zinc-800/50 bg-white/5 p-4 backdrop-blur-sm transition-all hover:border-zinc-700 hover:bg-white/10 cursor-pointer">
                    <h3 className="mb-2 font-medium text-white">{caseItem.title}</h3>
                    <div className="mb-2 inline-flex items-center rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 px-3 py-1 text-sm font-medium text-emerald-400">{caseItem.metric}</div>
                    <p className="text-sm leading-relaxed text-zinc-400">{caseItem.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
