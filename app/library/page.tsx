"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, Plus, Pencil, Copy, Trash2, Home, ChevronRight } from "lucide-react"

type SkillStatus = "draft" | "tested" | "deployed"

interface Skill { id: string; name: string; industry: string; industryColor: string; createdAt: string; status: SkillStatus; description: string }

const mockSkills: Skill[] = [
  { id: "1", name: "智能客服对话", industry: "电商", industryColor: "#f59e0b", createdAt: "2024-03-15", status: "deployed", description: "基于大语言模型的智能客服系统，支持多轮对话和情感识别。" },
  { id: "2", name: "文档智能摘要", industry: "金融", industryColor: "#3b82f6", createdAt: "2024-03-12", status: "tested", description: "自动分析长文档并生成结构化摘要。" },
  { id: "3", name: "代码审查助手", industry: "科技", industryColor: "#10b981", createdAt: "2024-03-10", status: "draft", description: "AI驱动的代码审查工具，自动检测潜在问题。" },
  { id: "4", name: "营销文案生成", industry: "营销", industryColor: "#ec4899", createdAt: "2024-03-08", status: "deployed", description: "自动生成多风格营销文案和广告语。" },
  { id: "5", name: "医疗问诊助手", industry: "医疗", industryColor: "#ef4444", createdAt: "2024-03-05", status: "tested", description: "辅助医生进行初步问诊，收集症状信息。" },
  { id: "6", name: "法律合同分析", industry: "法律", industryColor: "#8b5cf6", createdAt: "2024-03-01", status: "draft", description: "智能分析合同条款，识别风险点。" },
]

const statusConfig = { draft: { label: "草稿", className: "bg-muted text-muted-foreground" }, tested: { label: "已测试", className: "bg-blue-500/20 text-blue-400" }, deployed: { label: "已部署", className: "bg-emerald-500/20 text-emerald-400" } }

const tabs = [{ id: "created", label: "我创建的" }, { id: "favorited", label: "我收藏的" }, { id: "shared", label: "团队共享" }]

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState("created")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredSkills = useMemo(() => {
    let skills = activeTab === "created" ? mockSkills : activeTab === "favorited" ? mockSkills.slice(0, 2) : mockSkills.slice(2, 5)
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      skills = skills.filter(s => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
    }
    return skills
  }, [activeTab, searchQuery])

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center gap-2 text-sm mb-8">
          <Link href="/" className="flex items-center gap-1.5 text-zinc-400 hover:text-white"><Home className="size-4" />首页</Link>
          <ChevronRight className="size-4 text-zinc-600" />
          <span className="text-white">技能库</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <h1 className="text-2xl font-bold text-foreground">我的技能库</h1>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input placeholder="搜索技能..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-full sm:w-64 h-9 rounded-lg border border-border bg-input text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
            </div>
            <Link href="/create" className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shrink-0">
              <Plus className="w-4 h-4" /><span className="hidden sm:inline">创建技能</span>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-1 border-b border-border mb-8">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium transition-colors relative ${activeTab === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {tab.label}
              {activeTab === tab.id && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
            </button>
          ))}
        </div>

        {filteredSkills.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <Plus className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">还没有技能</h3>
            <p className="text-muted-foreground mb-6">去创建第一个吧</p>
            <Link href="/create" className="flex items-center gap-2 bg-primary px-6 py-3 rounded-lg text-primary-foreground font-semibold">
              <Plus className="w-4 h-4" />创建技能
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill) => {
              const status = statusConfig[skill.status]
              return (
                <Link key={skill.id} href={`/skill/${skill.id}`} className="group flex flex-col rounded-2xl border border-border bg-card p-5 hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-foreground text-lg leading-tight">{skill.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium shrink-0 ${status.className}`}>{status.label}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: `${skill.industryColor}20`, color: skill.industryColor }}>{skill.industry}</span>
                    <span className="text-muted-foreground text-xs">{skill.createdAt}</span>
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-2 flex-1 mt-3">{skill.description}</p>
                  <div className="flex items-center gap-2 pt-3 mt-3 border-t border-border">
                    <span className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"><Pencil className="w-3 h-3" />编辑</span>
                    <span className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"><Copy className="w-3 h-3" />复制</span>
                    <span className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1 ml-auto"><Trash2 className="w-3 h-3" />删除</span>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
