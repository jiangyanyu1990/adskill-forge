export function Footer() {
  return (
    <footer className="border-t border-border bg-background/50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <span className="text-xs font-bold text-white">A</span>
            </div>
            <span className="text-sm text-muted-foreground">© 2026 AdSkill Forge. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">关于我们</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">文档</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">联系我们</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
