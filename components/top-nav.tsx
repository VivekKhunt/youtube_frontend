"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, Bell, User, LogOut, Settings, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TopNav() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false)
        setShowNotifications(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <div className="bg-card/50 backdrop-blur-md border-b border-border/50 h-16 flex items-center justify-between px-4 md:px-6 sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-2 flex-shrink-0 hover:opacity-80 transition-opacity">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-lg">
          <span className="text-primary-foreground font-bold text-lg">▶</span>
        </div>
        <span className="font-bold text-xl text-foreground hidden sm:inline">StreamPoint</span>
      </Link>

      <form onSubmit={handleSearch} className="flex-1 max-w-md mx-2 md:mx-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search videos, channels..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-input border border-border rounded-full py-2.5 pl-4 pr-10 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm md:text-base"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Search size={18} />
          </button>
        </div>
      </form>

      <div className="flex items-center gap-2 md:gap-2 flex-shrink-0" ref={profileMenuRef}>
        {/* Notifications */}
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="p-2 hover:bg-secondary transition-colors"
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowProfileMenu(false)
            }}
          >
            <div className="relative">
              <Bell size={18} />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-accent rounded-full" />
            </div>
          </Button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-card border border-border rounded-lg shadow-xl p-0 overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {[
                  { title: "New video from TechChannel", time: "2 hours ago" },
                  { title: "Your video got 1K likes", time: "1 day ago" },
                  { title: "New comment on your video", time: "2 days ago" },
                ].map((notif, i) => (
                  <div key={i} className="px-4 py-3 hover:bg-secondary transition-colors border-b border-border/50 last:border-b-0 cursor-pointer">
                    <p className="text-sm text-foreground">{notif.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-border bg-secondary text-center">
                <button className="text-xs text-primary hover:underline font-semibold">View all</button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="p-2 hover:bg-secondary transition-colors"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu)
              setShowNotifications(false)
            }}
          >
            <User size={18} />
          </Button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <p className="text-sm font-semibold text-foreground">John Doe</p>
                <p className="text-xs text-muted-foreground">john@example.com</p>
              </div>

              <Link
                href="/account"
                className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
              >
                <User size={16} />
                Account Settings
              </Link>

              <Link
                href="/creator-studio"
                className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors border-t border-border"
              >
                <MoreVertical size={16} />
                Creator Studio
              </Link>

              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors border-t border-border">
                <Settings size={16} />
                Settings
              </button>

              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-destructive hover:bg-secondary transition-colors border-t border-border">
                <LogOut size={16} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
