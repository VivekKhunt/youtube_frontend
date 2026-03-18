"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Compass, CheckSquare, Upload, Settings, Users } from "lucide-react"

interface SidebarItem {
  name: string
  href: string
  icon: React.ReactNode
}

const menuItems: SidebarItem[] = [
  { name: "Home", href: "/", icon: <Home size={20} /> },
  { name: "Explore", href: "/explore", icon: <Compass size={20} /> },
  { name: "Subscriptions", href: "/subscriptions", icon: <CheckSquare size={20} /> },
  { name: "Watchlist", href: "/watchlist", icon: <CheckSquare size={20} /> },
]

const secondaryItems: SidebarItem[] = [
  { name: "Upload", href: "/upload", icon: <Upload size={20} /> },
  { name: "Admin", href: "/admin", icon: <Users size={20} /> },
  { name: "Settings", href: "/settings", icon: <Settings size={20} /> },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-56 bg-card/50 backdrop-blur-sm border-r border-border/50 h-screen overflow-y-auto hidden md:flex flex-col">
      <div className="p-6 border-b border-border/50 flex items-center gap-2">
        <div className="w-6 h-6 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-sm">▶</span>
        </div>
        <h2 className="font-bold text-lg text-foreground">StreamPoint</h2>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
              pathname === item.href
                ? "bg-primary text-primary-foreground shadow-lg"
                : "text-foreground hover:bg-secondary"
            }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="border-t border-border/50 p-4 space-y-3">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2">Subscriptions</h3>
        {/* Subscriptions list would go here */}
        <div className="text-xs text-muted-foreground px-2 py-1 italic">Sign in to see subscriptions</div>
      </div>

      <div className="border-t border-border/50 p-4 space-y-1 mb-4">
        {secondaryItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all ${
              pathname === item.href
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-secondary"
            }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
