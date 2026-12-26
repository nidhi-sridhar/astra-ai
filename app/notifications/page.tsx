'use client'

import { useEffect,useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Button } from '@/components/ui/button'
import { Check, X, Archive } from 'lucide-react'


type NotificationFilter = 'all' | 'recommendation' | 'collaboration' | 'message' | 'profile_view' | 'marketplace' | 'system'

type Notification = {
  id: string
  type: NotificationFilter
  title: string
  description: string
  actor?: string
  actorAvatar?: string
  timestamp: string
  read: boolean
  actionUrl?: string
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'recommendation':
      return '🤖'
    case 'collaboration':
      return '🤝'
    case 'message':
      return '💬'
    case 'profile_view':
      return '👁️'
    case 'marketplace':
      return '🏪'
    case 'system':
      return '⚙️'
    default:
      return '📢'
  }
}

const getNotificationColor = (type: string) => {
  switch (type) {
    case 'recommendation':
      return 'bg-blue-500/10 text-blue-600'
    case 'collaboration':
      return 'bg-green-500/10 text-green-600'
    case 'message':
      return 'bg-purple-500/10 text-purple-600'
    case 'profile_view':
      return 'bg-orange-500/10 text-orange-600'
    case 'marketplace':
      return 'bg-pink-500/10 text-pink-600'
    case 'system':
      return 'bg-gray-500/10 text-gray-600'
    default:
      return 'bg-primary/10 text-primary'
  }
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [selectedFilter, setSelectedFilter] =
    useState<NotificationFilter>('all')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
  const loadNotifications = async () => {
    try {
      const email = localStorage.getItem('userEmail')

      if (!email) {
        console.error('No logged-in user email found')
        setLoading(false)
        return
      }

      // Find the startup belonging to the logged-in user
      const startupResponse = await fetch(
        `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
      )

      if (!startupResponse.ok) {
        throw new Error('Could not find startup')
      }

      const startup = await startupResponse.json()
      const startupName = startup.startup_name

      // Fetch real data from backend
      const [messagesResponse, collaborationResponse, recommendationsResponse] =
        await Promise.all([
          fetch(
            `https://astra-ai-backend-rfrz.onrender.com/messages/${encodeURIComponent(startupName)}`
          ),
          fetch(
            `https://astra-ai-backend-rfrz.onrender.com/collaboration/${encodeURIComponent(startupName)}`
          ),
          fetch(
            `https://astra-ai-backend-rfrz.onrender.com/recommend/${encodeURIComponent(startupName)}`
          ),
        ])

      const messages = messagesResponse.ok
        ? await messagesResponse.json()
        : []

      const collaborations = collaborationResponse.ok
        ? await collaborationResponse.json()
        : []

      const recommendations = recommendationsResponse.ok
        ? await recommendationsResponse.json()
        : []

      const savedReadState = JSON.parse(
        localStorage.getItem('notificationReadState') || '{}'
      )

      const savedDeletedState = JSON.parse(
        localStorage.getItem('notificationDeletedState') || '{}'
      )

      const realNotifications: Notification[] = []

      // -------------------------
// MESSAGES
// -------------------------
messages.forEach((msg: any, index: number) => {
  const id = `message-${msg.from_startup}-${msg.message}-${index}`

  if (!savedDeletedState[id]) {
    realNotifications.push({
      id,
      type: 'message',
      title: `New Message from ${msg.from_startup}`,
      description: msg.message,
      actor: msg.from_startup,
      actorAvatar: '💬',
      timestamp: 'Recent',
      read: !!savedReadState[id],
      actionUrl: '/messages',
    })
  }
})
      // -------------------------
      // COLLABORATION REQUESTS
      // -------------------------
      collaborations
        .filter((req: any) => req.status === 'Pending')
        .forEach((req: any, index: number) => {
          const id = `collaboration-${req.from_startup}-${index}`

          if (!savedDeletedState[id]) {
            realNotifications.push({
              id,
              type: 'collaboration',
              title: 'New Collaboration Request',
              description: req.message,
              actor: req.from_startup,
              actorAvatar: '🤝',
              timestamp: 'Pending',
              read: !!savedReadState[id],
            })
          }
        })

      // -------------------------
      // AI RECOMMENDATIONS
      // -------------------------
      recommendations.forEach((rec: any, index: number) => {
        const id = `recommendation-${rec.startup}-${index}`

        if (!savedDeletedState[id]) {
          realNotifications.push({
            id,
            type: 'recommendation',
            title: 'New AI Recommendation',
            description: `${rec.startup} is recommended as a potential startup match.`,
            actor: rec.startup,
            actorAvatar: '🚀',
            timestamp: `${Math.round((rec.score || 0) * 100)}% match`,
            read: !!savedReadState[id],
          })
        }
      })

      setNotifications(realNotifications)
    } catch (error) {
      console.error('Failed to load notifications:', error)
    } finally {
      setLoading(false)
    }
  }

  loadNotifications()
}, [])
  const filterOptions: { value: NotificationFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'recommendation', label: 'Recommendations' },
    { value: 'collaboration', label: 'Collaboration' },
    { value: 'message', label: 'Messages' },
    { value: 'profile_view', label: 'Profile Views' },
    { value: 'marketplace', label: 'Marketplace' },
    { value: 'system', label: 'System' },
  ]

  const filteredNotifications =
    selectedFilter === 'all'
      ? notifications
      : notifications.filter((n) => n.type === selectedFilter)

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
  const saved = JSON.parse(
    localStorage.getItem('notificationReadState') || '{}'
  )

  saved[id] = true

  localStorage.setItem(
    'notificationReadState',
    JSON.stringify(saved)
  )

  setNotifications((prev) =>
    prev.map((n) =>
      n.id === id ? { ...n, read: true } : n
    )
  )
}

  const markAllAsRead = () => {
  const saved = JSON.parse(
    localStorage.getItem('notificationReadState') || '{}'
  )

  notifications.forEach((notification) => {
    saved[notification.id] = true
  })

  localStorage.setItem(
    'notificationReadState',
    JSON.stringify(saved)
  )

  setNotifications((prev) =>
    prev.map((n) => ({ ...n, read: true }))
  )
}

 const deleteNotification = (id: string) => {
  const deleted = JSON.parse(
    localStorage.getItem('notificationDeletedState') || '{}'
  )

  deleted[id] = true

  localStorage.setItem(
    'notificationDeletedState',
    JSON.stringify(deleted)
  )

  setNotifications((prev) =>
    prev.filter((n) => n.id !== id)
  )
}
if (loading) {
  return (
    <AppLayout>
      <div className="h-full bg-background flex items-center justify-center">
        <p className="text-muted-foreground">
          Loading notifications...
        </p>
      </div>
    </AppLayout>
  )
}
const handleViewNotification = async (notification: Notification) => {
  if (notification.type === 'message' && notification.actor) {
    try {
      const response = await fetch(
        'https://astra-ai-backend-rfrz.onrender.com/startups'
      )

      if (!response.ok) {
        throw new Error('Could not fetch startups')
      }

      const startups = await response.json()

      const sender = startups.find(
        (startup: any) =>
          startup.startup_name?.toLowerCase() ===
          notification.actor?.toLowerCase()
      )

      if (!sender?.owner_email) {
        alert("Could not find the sender's startup profile.")
        return
      }

      localStorage.setItem(
  'messageRecipientStartup',
  notification.actor
)
    } catch (error) {
      console.error('Error opening notification:', error)
      alert('Unable to open this conversation. Please try again.')
      return
    }
  }

  if (notification.actionUrl) {
    window.location.href = notification.actionUrl
  }
}
  return (
    <AppLayout>
      <div className="h-full bg-background overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
              <p className="text-muted-foreground">
                {unreadCount > 0
                  ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
                  : 'All caught up!'}
              </p>
            </div>
            {unreadCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={markAllAsRead}
                className="text-xs"
              >
                <Check className="size-4 mr-2" />
                Mark all as read
              </Button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="mb-6 flex flex-wrap gap-2 pb-4 border-b border-border">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedFilter(option.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedFilter === option.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-border'
                }`}
              >
                {option.label}
                {option.value !== 'all' && (
                  <span className="ml-2 text-xs opacity-70">
                    ({notifications.filter((n) => n.type === option.value).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Notifications List */}
          <div className="space-y-3">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-3">📭</div>
                <p className="text-muted-foreground">
                  {selectedFilter === 'all'
                    ? 'No notifications yet'
                    : `No ${filterOptions.find((o) => o.value === selectedFilter)?.label.toLowerCase()} notifications`}
                </p>
              </div>
            ) : (
              filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`border rounded-lg p-4 transition-all ${
                    notification.read
                      ? 'border-border bg-background'
                      : 'border-primary/50 bg-primary/5 hover:bg-primary/10'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`text-2xl pt-1 flex-shrink-0 rounded-full p-2 w-10 h-10 flex items-center justify-center ${getNotificationColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {notification.title}
                          </h3>
                          <p className="text-sm text-foreground/80 mt-1">
                            {notification.description}
                          </p>
                          {notification.actor && (
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-sm">{notification.actorAvatar}</span>
                              <span className="text-xs text-muted-foreground">
                                {notification.actor}
                              </span>
                            </div>
                          )}
                          <span className="text-xs text-muted-foreground mt-2 block">
                            {notification.timestamp}
                          </span>
                        </div>

                        {/* Unread Indicator */}
                        {!notification.read && (
                          <div className="flex-shrink-0 size-3 bg-primary rounded-full mt-1" />
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/50">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="text-xs text-primary hover:text-primary/80 font-medium transition-all"
                          >
                            Mark as read
                          </button>
                        )}
                        {notification.actionUrl && (
  <button
    onClick={() => handleViewNotification(notification)}
    className="text-xs text-primary hover:text-primary/80 font-medium transition-all"
  >
    View
  </button>
)}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="ml-auto text-xs text-muted-foreground hover:text-foreground transition-all"
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
