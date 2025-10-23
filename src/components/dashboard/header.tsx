'use client'

import { Bell, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  onMenuClick?: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-foreground"
            onClick={onMenuClick}
          >
            <Menu size={20} />
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
            <p className="text-sm text-muted-foreground">Welcome back!</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative text-foreground hover:text-accent-foreground hover:bg-accent/10">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
          </Button>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">My Clinic</p>
              <p className="text-xs text-muted-foreground">Starter Plan</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B7355] to-[#6B5444] flex items-center justify-center text-[#F5EFE7] font-semibold shadow-md">
              MC
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
