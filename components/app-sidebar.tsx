'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Briefcase,
  ShoppingBag,
  Zap,
  MessageSquare,
  Bell,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
}

export function AppSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const handleLogout = () => {
  localStorage.removeItem("userName")
  localStorage.removeItem("userEmail")
  localStorage.removeItem("token")
  localStorage.removeItem("authToken")
  localStorage.removeItem("user")

  window.location.href = "/login"
}
  const mainNav: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard className="size-5" /> },
    { label: 'My Startup', href: '/startup-profile', icon: <Briefcase className="size-5" /> },
    { label: 'Marketplace', href: '/marketplace', icon: <ShoppingBag className="size-5" /> },
    { label: 'AI Matches', href: '/ai-recommendations', icon: <Zap className="size-5" /> },
    { label: 'Directory', href: '/directory', icon: <Briefcase className="size-5" /> },
    { label: 'Messages', href: '/messages', icon: <MessageSquare className="size-5" /> },
  ]

  const bottomNav: NavItem[] = [
    { label: 'Notifications', href: '/notifications', icon: <Bell className="size-5" /> },
    { label: 'Analytics', href: '/analytics', icon: <BarChart3 className="size-5" /> },
    { label: 'Settings', href: '/settings', icon: <Settings className="size-5" /> },
  ]

  return (
    <aside
      className={cn(
        'h-screen border-r border-border bg-sidebar text-sidebar-foreground transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <Link
          href="/dashboard"
          className={cn(
            'flex items-center gap-2 border-b border-border px-4 py-4 font-bold transition-all',
            collapsed ? 'justify-center' : ''
          )}
        >
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
            ⚡
          </div>
          {!collapsed && <span className="text-lg">Astra</span>}
        </Link>

        {/* Main Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-2 overflow-y-auto">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                size="lg"
                className={cn(
                  'w-full justify-start gap-3',
                  collapsed ? 'justify-center px-0' : ''
                )}
                title={collapsed ? item.label : undefined}
              >
                {item.icon}
                {!collapsed && <span>{item.label}</span>}
              </Button>
            </Link>
          ))}
        </nav>

        {/* Divider */}
        <div className="border-t border-border px-2 py-4 space-y-2">
          {bottomNav.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                size="lg"
                className={cn(
                  'w-full justify-start gap-3',
                  collapsed ? 'justify-center px-0' : ''
                )}
                title={collapsed ? item.label : undefined}
              >
                {item.icon}
                {!collapsed && <span>{item.label}</span>}
              </Button>
            </Link>
          ))}
        </div>

        {/* User Section */}
        <div className="border-t border-border p-4">
          <Button
  variant="ghost"
  size="lg"
  onClick={handleLogout}
  className={cn(
    'w-full justify-start gap-2',
    collapsed ? 'justify-center px-0' : ''
  )}
  title={collapsed ? 'Logout' : undefined}
>
            <LogOut className="size-5" />
            {!collapsed && <span>Logout</span>}
          </Button>
        </div>

        {/* Collapse Toggle */}
        <div className="border-t border-border p-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed(!collapsed)}
            className="w-full justify-center"
            title="Toggle sidebar"
          >
            <ChevronDown
              className={cn(
                'size-4 transition-transform',
                collapsed ? 'rotate-180' : 'rotate-90'
              )}
            />
          </Button>
        </div>
      </div>
    </aside>
  )
}
