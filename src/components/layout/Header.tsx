"use client"

import { useAuthStore } from "@/store/authStore"
import { Bell, User } from "lucide-react"

export function Header() {
  const user = useAuthStore(state => state.user)

  return (
    <header className="flex h-14 items-center justify-between border-b bg-card px-6">
      <div className="flex-1" />
      <div className="flex items-center space-x-4">
        <button className="text-muted-foreground hover:text-foreground">
          <Bell className="h-5 w-5" />
        </button>
        <div className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <User className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium">{user?.name || "User"}</span>
        </div>
      </div>
    </header>
  )
}
