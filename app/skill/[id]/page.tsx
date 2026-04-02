"use client"

import { useState } from "react"
import Link from "next/link"
import { Save, Download, RefreshCw, Database, Play, Pencil, Home, ChevronRight } from "lucide-react"

const initialSteps = [
  { id: 1, title: "检查素材疲劳度指标", description: "对比近7天CTR趋势，标记下降超过15%的素材" },
  { id: 2, title: "分析竞品变化", description: "检查同行业竞品近期出价和素材策略变化" },
  { id: 3, title: "执行阶梯式出价调整", description: "根据衰退程度，分3档调整出价" },
]

const sampleCode = `{
  "action": "adjust_bid",
  "parameters": {
    "strategy": "tiered",
    "tiers": [
      { "decay_rate": "0-10%", "adjustment": "-5%" },
      { "decay_rate": "10-20%", "adjustment": "-10%" },
      { "decay_rate": ">20%", "adjustment": "-15%" }
    ]
  }
}`

export default function SkillPreviewPage() {
  const [skillName, setSkillName] = useState("素材疲劳度智能优化")
  const [overview, setOverview] = useState("当广告素材展示效果持续下降时，自动检测疲劳度指标并执行智能出价调整。")
  const [selectedStepId, setSelectedStepId] = useState(1)
  const [isEditingOverview, setIsEditingOverview] = useState(false)

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center gap-2 text-sm mb-8">
          <Link href="/" className="flex items-center gap-1.5 text-zinc-400 hover:text-white"><Home className="size-4" />首页</Link>
          <ChevronRight className="size-4 text-zinc-600" />
          <Link href="/library" className="text-zinc-400 hover:text-white">技能库</Link>
          <ChevronRight className="size-4 text-zinc-600" />
          <span className="text-white">技能预览</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row gap-8 pb-24">
          <div className="flex-1 space-y-8">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 group">
                  <h1 className="text-2xl font-bold text-foreground">{skillName}</h1>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity"><Pencil className="w-4 h-4 text-muted-foreground" /></button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">广告投放</span>
                  <span className="px-2.5 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium">效果优化</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                  <Save className="w-4 h-4" />保存
                </button>
                <button className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                  <Download className="w-4 h-4" />导出
                </button>
              </div>
            </header>

            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">技能概述</h2>
                <button onClick={() => setIsEditingOverview(!isEditingOverview)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Pencil className="w-4 h-4" />{isEditingOverview ? "完成" : "编辑"}
                </button>
              </div>
              {isEditingOverview ? (
                <textarea value={overview} onChange={(e) => setOverview(e.target.value)} className="w-full min-h-[100px] rounded-lg border border-border bg-card p-4 text-sm text-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary/50" />
              ) : (
                <p className="text-muted-foreground leading-relaxed bg-card/30 p-4 rounded-lg border border-border">{overview}</p>
              )}
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">执行步骤</h2>
              <div className="space-y-3">
                {initialSteps.map((step) => (
                  <div key={step.id} onClick={() => setSelectedStepId(step.id)}
                    className={`group flex items-start gap-4 p-4 rounded-lg border transition-all cursor-pointer ${step.id === selectedStepId ? "bg-primary/10 border-primary" : "bg-card/50 border-border hover:bg-card"}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step.id === selectedStepId ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{step.id}</div>
                    <div className="flex-1">
                      <h4 className={`font-semibold mb-1 ${step.id === selectedStepId ? "text-primary" : "text-foreground"}`}>{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                    <button className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"><Pencil className="w-4 h-4 text-muted-foreground" /></button>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">判断规则</h2>
              <div className="space-y-3">
                <div className="p-4 rounded-lg border border-border bg-card/50">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="px-2 py-1 rounded bg-accent/20 text-accent font-mono font-semibold">if</span>
                    <span className="text-foreground">CTR 连续3天下降 &gt; 10%</span>
                    <span className="px-2 py-1 rounded bg-primary/20 text-primary font-mono font-semibold">then</span>
                    <span className="text-foreground">触发此技能</span>
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card/50">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="px-2 py-1 rounded bg-accent/20 text-accent font-mono font-semibold">if</span>
                    <span className="text-foreground">素材展示次数 &gt; 10000 且 转化率 &lt; 基准值50%</span>
                    <span className="px-2 py-1 rounded bg-primary/20 text-primary font-mono font-semibold">then</span>
                    <span className="text-foreground">标记为疲劳素材</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">操作指令</h2>
              <div className="rounded-lg border border-border bg-background/50 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/30">
                  <span className="text-xs font-mono text-muted-foreground uppercase">json</span>
                </div>
                <pre className="p-4 overflow-x-auto text-sm"><code className="font-mono text-foreground/90">{sampleCode}</code></pre>
              </div>
            </section>
          </div>

          <div className="lg:w-[40%]">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-lg font-semibold text-foreground mb-2">流程图</h2>
              <p className="text-sm text-muted-foreground mb-6">点击节点查看对应步骤</p>
              <div className="bg-card/50 rounded-xl border border-border p-6">
                <div className="flex flex-col items-center gap-2">
                  {initialSteps.map((step, index) => (
                    <div key={step.id} className="flex flex-col items-center">
                      <button onClick={() => setSelectedStepId(step.id)}
                        className={`w-full max-w-[200px] px-4 py-3 rounded-lg border-2 text-sm font-medium text-center transition-all ${step.id === selectedStepId ? "bg-primary/20 border-primary text-primary shadow-lg shadow-primary/20" : "bg-card border-border text-foreground hover:border-primary/50"}`}>
                        <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-primary/20 border border-primary flex items-center justify-center text-xs text-primary font-bold">{step.id}</span>
                        {step.title}
                      </button>
                      {index < initialSteps.length - 1 && (
                        <div className="flex flex-col items-center">
                          <div className="w-0.5 h-4 bg-muted-foreground/40" />
                          <svg width="12" height="8" viewBox="0 0 12 8" className="text-muted-foreground/40"><path d="M6 8L0 0H12L6 8Z" fill="currentColor" /></svg>
                          <div className="w-0.5 h-4 bg-muted-foreground/40" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 border-t border-border bg-background/95 backdrop-blur">
        <div className="flex items-center justify-center gap-4 p-4">
          <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
            <RefreshCw className="w-4 h-4" />重新生成
          </button>
          <Link href="/library" className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
            <Database className="w-4 h-4" />保存到技能库
          </Link>
          <button className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2.5 text-sm text-secondary-foreground hover:bg-secondary/80 transition-colors">
            <Play className="w-4 h-4" />一键测试
          </button>
        </div>
      </footer>
    </div>
  )
}
