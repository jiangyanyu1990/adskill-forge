import { HeroSection } from "@/components/hero-section"
import { QuickActions } from "@/components/quick-actions"
import { SkillTemplates } from "@/components/skill-templates"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />
        <QuickActions />
        <SkillTemplates />
      </main>
    </div>
  )
}
