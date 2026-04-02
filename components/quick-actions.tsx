"use client"

import { Wand2, FileText, Upload, ArrowRight } from "lucide-react"
import Link from "next/link"

const actions = [
  { icon: Wand2, title: "描述需求生成", description: "用一句话描述你想要的技能", gradient: "from-primary/20 to-primary/5", iconColor: "text-primary" },
  { icon: FileText, title: "从模板开始", description: "选择已有模板快速创建", gradient: "from-accent/20 to-accent/5", iconColor: "text-accent" },
  { icon: Upload, title: "导入已有技能", description: "导入JSON/YAML格式技能", gradient: "from-emerald-500/20 to-emerald-500/5", iconColor: "text-emerald-400" },
]

export function QuickActions() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {actions.map((action) => (
            <Link key={action.title} href="/create" className="group relative flex flex-col items-start rounded-2xl border border-border bg-card p-6 text-left transition-all duration-300 hover:border-primary/50 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/5">
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative z-10">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary ${action.iconColor}`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{action.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{action.description}</p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  开始 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
