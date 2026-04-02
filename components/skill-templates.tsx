"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"

const templates = [
  { name: "智能文案生成器", tag: "电商", tagColor: "bg-primary/20 text-primary", description: "根据产品特性自动生成吸引眼球的营销文案。", uses: "12.5K" },
  { name: "广告标题优化", tag: "信息流", tagColor: "bg-accent/20 text-accent", description: "分析并优化广告标题，提升点击率和转化效果。", uses: "8.3K" },
  { name: "竞品分析助手", tag: "市场", tagColor: "bg-emerald-500/20 text-emerald-400", description: "自动收集和分析竞争对手的广告策略。", uses: "6.7K" },
  { name: "用户画像生成", tag: "策略", tagColor: "bg-amber-500/20 text-amber-400", description: "基于数据分析创建详细的目标用户画像。", uses: "5.2K" },
  { name: "素材创意推荐", tag: "创意", tagColor: "bg-rose-500/20 text-rose-400", description: "智能推荐高效转化的创意素材。", uses: "9.1K" },
  { name: "ROI预测模型", tag: "数据", tagColor: "bg-cyan-500/20 text-cyan-400", description: "预测广告投放的投资回报率。", uses: "4.8K" },
]

export function SkillTemplates() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">热门技能模板</h2>
            <p className="mt-2 text-muted-foreground">探索社区创建的优质技能，一键即可使用</p>
          </div>
          <Link href="/library" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-accent transition-colors">
            查看全部 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <Link key={template.name} href="/skill/1" className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
              <span className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium ${template.tagColor}`}>{template.tag}</span>
              <h3 className="mt-4 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{template.name}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed line-clamp-2">{template.description}</p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="text-xs text-muted-foreground">{template.uses} 次使用</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
