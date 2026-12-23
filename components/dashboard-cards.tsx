import { TrendingUp, Users, Briefcase, MessageSquare } from 'lucide-react'
import { useEffect, useState } from 'react'

export function AnalyticsCards() {
  const [stats, setStats] = useState({
    startups: 0,
    collaborations: 0,
    messages: 0,
    recommendations: 0,
  })

  useEffect(() => {
    const loadStats = async () => {
      try {
        const email = localStorage.getItem('userEmail')

        if (!email) {
          console.error('No logged-in user email found')
          return
        }

        const startupResponse = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
        )

        if (!startupResponse.ok) {
          throw new Error("Could not find user's startup")
        }

        const startup = await startupResponse.json()

        const statsResponse = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/dashboard/stats/${encodeURIComponent(
            startup.startup_name
          )}`
        )

        if (!statsResponse.ok) {
          throw new Error('Could not load dashboard statistics')
        }

        const data = await statsResponse.json()

        setStats(data)
      } catch (error) {
        console.error('Failed to load dashboard stats:', error)
      }
    }

    loadStats()
  }, [])

  const cards = [
    {
      label: 'Total Startups',
      value: stats.startups,
      icon: Users,
      change: 'Registered startups',
    },
    {
      label: 'Collaboration Requests',
      value: stats.collaborations,
      icon: Users,
      change: 'Pending requests',
    },
    {
      label: 'AI Recommendations',
      value: stats.recommendations,
      icon: Briefcase,
      change: 'Available matches',
    },
    {
      label: 'Messages',
      value: stats.messages,
      icon: MessageSquare,
      change: 'Total messages',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {card.label}
              </p>

              <p className="text-3xl font-bold mt-2">
                {card.value}
              </p>
            </div>

            <div className="p-2 bg-primary/10 rounded-lg">
              <card.icon className="size-5 text-primary" />
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            {card.change}
          </p>
        </div>
      ))}
    </div>
  )
}

export function RecentMessages() {
  const [messages, setMessages] = useState<any[]>([])

  useEffect(() => {
    const loadMessages = async () => {
      const email = localStorage.getItem('userEmail')

      if (!email) {
        console.error('No logged-in user email found')
        return
      }

      try {
        const startupResponse = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
        )

        if (!startupResponse.ok) {
          throw new Error('Could not find startup')
        }

        const startup = await startupResponse.json()

        const response = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/messages/${encodeURIComponent(
            startup.startup_name
          )}`
        )

        if (!response.ok) {
          throw new Error('Could not load messages')
        }

        const data = await response.json()

        setMessages(data)
      } catch (error) {
        console.error('Failed to load messages:', error)
      }
    }

    loadMessages()
  }, [])

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-bold text-lg mb-4">
        Recent Messages
      </h3>

      <div className="space-y-3">
        {messages.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No recent messages.
          </p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className="flex gap-3 p-3 rounded-lg hover:bg-muted"
            >
              <span className="text-2xl">💬</span>

              <div className="flex-1">
                <p className="font-medium">
                  {msg.from_startup}
                </p>

                <p className="text-sm text-muted-foreground truncate">
                  {msg.message}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export function CollaborationRequests() {
  const [requests, setRequests] = useState<any[]>([])

  useEffect(() => {
    const email = localStorage.getItem('userEmail')

    if (!email) {
      console.error('No logged-in user email found')
      return
    }

    fetch(
      `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error('Could not find startup')
        }

        return res.json()
      })
      .then((startup) => {
        return fetch(
          `https://astra-ai-backend-rfrz.onrender.com/collaboration/${encodeURIComponent(
            startup.startup_name
          )}`
        )
      })
      .then((res) => res.json())
      .then((data) => {
        setRequests(
          data.filter((req: any) => req.status === 'Pending')
        )
      })
      .catch((error) => {
        console.error(
          'Failed to load collaboration requests:',
          error
        )
      })
  }, [])

  async function updateStatus(
    fromStartup: string,
    status: string
  ) {
    const email = localStorage.getItem('userEmail')

    if (!email) return

    try {
      const startupResponse = await fetch(
        `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
      )

      if (!startupResponse.ok) {
        throw new Error('Could not find startup')
      }

      const startup = await startupResponse.json()

      const response = await fetch(
        'https://astra-ai-backend-rfrz.onrender.com/collaboration/update',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from_startup: fromStartup,
            to_startup: startup.startup_name,
            status: status,
          }),
        }
      )

      if (response.ok) {
        setRequests((prev) =>
          prev.filter(
            (req) => req.from_startup !== fromStartup
          )
        )
      }
    } catch (error) {
      console.error(
        'Failed to update collaboration request:',
        error
      )
    }
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-bold text-lg mb-4">
        Collaboration Requests
      </h3>

      <div className="space-y-3">
        {requests.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No pending collaboration requests.
          </p>
        ) : (
          requests.map((req, index) => (
            <div
              key={index}
              className="flex gap-3 items-start p-3 rounded-lg border border-border"
            >
              <span className="text-2xl">🤝</span>

              <div className="flex-1">
                <p className="font-medium text-sm">
                  {req.from_startup}
                </p>

                <p className="text-sm text-muted-foreground mb-3">
                  {req.message}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      updateStatus(
                        req.from_startup,
                        'Accepted'
                      )
                    }
                    className="text-xs px-3 py-1 rounded bg-primary text-primary-foreground"
                  >
                    Accept
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(
                        req.from_startup,
                        'Rejected'
                      )
                    }
                    className="text-xs px-3 py-1 rounded border border-border"
                  >
                    Decline
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export function ServiceRequests() {
  const [requests, setRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadServiceRequests = async () => {
      try {
        const email = localStorage.getItem('userEmail')

        if (!email) {
          console.error('No logged-in user email found')
          setLoading(false)
          return
        }

        // Find the startup owned by the logged-in user.
        const startupResponse = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(
            email
          )}`
        )

        if (!startupResponse.ok) {
          throw new Error("Could not find user's startup")
        }

        const startup = await startupResponse.json()

        // Load pending requests sent to this startup.
        const response = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/marketplace/service-requests/${encodeURIComponent(
            startup.startup_name
          )}`
        )

        if (!response.ok) {
          throw new Error('Could not load service requests')
        }

        const data = await response.json()

        setRequests(data)
      } catch (error) {
        console.error(
          'Failed to load service requests:',
          error
        )
      } finally {
        setLoading(false)
      }
    }

    loadServiceRequests()
  }, [])

  async function updateServiceRequest(
    request: any,
    status: 'Accepted' | 'Declined'
  ) {
    try {
      const response = await fetch(
        'https://astra-ai-backend-rfrz.onrender.com/marketplace/service-request/update',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_name: request.service_name,
            from_startup: request.from_startup,
            to_startup: request.to_startup,
            status,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to update service request'
        )
      }

      // Remove the handled request from the pending list.
      setRequests((prev) =>
        prev.filter(
          (item) =>
            !(
              item.service_name === request.service_name &&
              item.from_startup === request.from_startup &&
              item.to_startup === request.to_startup
            )
        )
      )
    } catch (error) {
      console.error(
        'Failed to update service request:',
        error
      )

      alert(
        error instanceof Error
          ? error.message
          : 'Failed to update service request'
      )
    }
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-bold text-lg mb-4">
        Service Requests
      </h3>

      {loading ? (
        <p className="text-sm text-muted-foreground">
          Loading service requests...
        </p>
      ) : requests.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No pending service requests.
        </p>
      ) : (
        <div className="space-y-3">
          {requests.map((request, index) => (
            <div
              key={`${request.service_name}-${request.from_startup}-${index}`}
              className="flex gap-3 items-start p-3 rounded-lg border border-border"
            >
              <span className="text-2xl">🛠️</span>

              <div className="flex-1">
                <p className="font-medium text-sm">
                  {request.from_startup}
                </p>

                <p className="text-sm text-muted-foreground mb-1">
                  Requested service:
                </p>

                <p className="font-medium text-sm mb-3">
                  {request.service_name}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      updateServiceRequest(
                        request,
                        'Accepted'
                      )
                    }
                    className="text-xs px-3 py-1 rounded bg-primary text-primary-foreground"
                  >
                    Accept
                  </button>

                  <button
                    onClick={() =>
                      updateServiceRequest(
                        request,
                        'Declined'
                      )
                    }
                    className="text-xs px-3 py-1 rounded border border-border"
                  >
                    Decline
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function AIRecommendationPreview() {
  const [recommendations, setRecommendations] = useState<any[]>([])

  useEffect(() => {
    const startupName = localStorage.getItem('startupName')

    if (!startupName) {
      console.error('No logged-in startup found')
      return
    }

    fetch(
      `https://astra-ai-backend-rfrz.onrender.com/recommend/${encodeURIComponent(
        startupName
      )}`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch recommendations')
        }

        return res.json()
      })
      .then((data) => {
        setRecommendations(data)
      })
      .catch((error) => {
        console.error('Recommendation error:', error)
      })
  }, [])

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-bold text-lg mb-4">
        AI-Powered Recommendations
      </h3>

      <div className="space-y-3">
        {recommendations.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No recommendations available.
          </p>
        ) : (
          recommendations.map((rec, index) => (
            <div
              key={index}
              className="flex gap-3 items-center p-3 rounded-lg border border-border"
            >
              <span className="text-2xl">🚀</span>

              <div className="flex-1">
                <p className="font-medium text-sm">
                  {rec.startup}
                </p>

                <p className="text-xs text-muted-foreground">
                  AI-based startup match
                </p>
              </div>

              <div className="text-right">
                <div className="text-lg font-bold text-primary">
                  {(rec.score * 100).toFixed(0)}%
                </div>

                <p className="text-xs text-muted-foreground">
                  Match
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}