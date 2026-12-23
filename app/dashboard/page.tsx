'use client'

import { useEffect, useState } from "react"
import { AppLayout } from '@/components/app-layout'
import {
  AnalyticsCards,
  RecentMessages,
  CollaborationRequests,
  AIRecommendationPreview,
} from '@/components/dashboard-cards'

export default function DashboardPage() {
  const [userName, setUserName] = useState("")
  const [startupName, setStartupName] = useState("")

  useEffect(() => {
    const loadUser = async () => {
      const name = localStorage.getItem("userName")
      const email = localStorage.getItem("userEmail")

      if (name) {
        setUserName(name)
      }

      if (!email) {
        console.error("No logged-in user email found")
        return
      }

      try {
        const response = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
        )

        if (response.status === 404) {
  window.location.href = "/startup"
  return
}

if (!response.ok) {
  throw new Error("Could not load startup")
}

        const startup = await response.json()

        setStartupName(startup.startup_name)

        // Used by the recommendation component
        localStorage.setItem("startupName", startup.startup_name)
      } catch (error) {
        console.error("Failed to load startup:", error)
      }
    }

    loadUser()
  }, [])

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto space-y-8">

        <div>
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, {userName}
          </h1>

          <p className="text-muted-foreground">
            {startupName
              ? `${startupName} dashboard`
              : "Here's what's happening with your startup today"}
          </p>
        </div>

        <AnalyticsCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-8">
            <RecentMessages />
            <CollaborationRequests />
          </div>

          <div>
            <AIRecommendationPreview />
          </div>

        </div>
      </div>
    </AppLayout>
  )
}