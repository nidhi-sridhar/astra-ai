'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search, User, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function AppHeader() {
  const [showProfile, setShowProfile] = useState(false)
  const [userName, setUserName] = useState('User')
  const [userEmail, setUserEmail] = useState('')

  useEffect(() => {
    const name = localStorage.getItem('userName')
    const email = localStorage.getItem('userEmail')

    if (name) setUserName(name)
    if (email) setUserEmail(email)
  }, [])

  const handleLogout = () => {
    // Remove logged-in user information
    localStorage.removeItem('userName')
    localStorage.removeItem('userEmail')

    // Remove any other login/session data if present
    localStorage.removeItem('token')
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')

    // Close profile menu
    setShowProfile(false)

    // Go back to login
    window.location.href = '/login'
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-4">

        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />

            <input
              type="text"
              placeholder="Search startups, services, people..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-muted border border-border text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 ml-6">


          {/* Profile Menu */}
          <div className="relative">

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowProfile(!showProfile)}
            >
              <User className="size-5" />
            </Button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-56 rounded-lg border border-border bg-card shadow-lg">

                {/* User Info */}
                <div className="p-4 border-b border-border">
                  <p className="font-medium text-sm">
                    {userName}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {userEmail}
                  </p>
                </div>

                <nav className="p-2 space-y-1">

                  {/* My Profile */}
                  <Link
                    href="/startup-profile"
                    onClick={() => setShowProfile(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded text-sm hover:bg-muted"
                  >
                    <User className="size-4" />
                    My Profile
                  </Link>

                  {/* Settings */}
                  <Link
                    href="/settings"
                    onClick={() => setShowProfile(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded text-sm hover:bg-muted"
                  >
                    <User className="size-4" />
                    Settings
                  </Link>

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded text-sm hover:bg-muted text-destructive"
                  >
                    <LogOut className="size-4" />
                    Logout
                  </button>

                </nav>
              </div>
            )}

          </div>
        </div>
      </div>
    </header>
  )
}