import { ChatInterface } from '@/components/ChatInterface'
import { MouseEffect } from '@/components/MouseEffect'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function Page() {
  return (
    <main className="h-[100dvh] overflow-hidden flex items-center justify-center" style={{ background: 'var(--bg)' }}>
      <MouseEffect />
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-[680px] h-[100dvh] flex flex-col">
        <ChatInterface />
      </div>
    </main>
  )
}
