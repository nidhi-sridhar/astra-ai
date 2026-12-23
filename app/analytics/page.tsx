'use client'

import { useEffect, useMemo, useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Button } from '@/components/ui/button'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  Eye,
  Users,
  MessageSquare,
  ShoppingCart,
} from 'lucide-react'

type Startup = {
  startup_name: string
  owner_email?: string
  industry?: string
  description?: string
  services_offered?: string[]
  services_needed?: string[]
  funding_stage?: string
  location?: string
  mission?: string
  vision?: string
  tech_stack?: string[]
}

type Message = {
  from_startup: string
  to_startup: string
  message: string
}

type Collaboration = {
  from_startup: string
  to_startup: string
  message?: string
  status?: string
}

type Recommendation = {
  startup: string
  score?: number
  score_percentage?: number
  reasons?: string[]
  matched_services?: string[]
}

type AnalyticsState = {
  messages: number
  sentMessages: number
  receivedMessages: number
  connectionRequests: number
  acceptedConnections: number
  servicesBooked: number
  revenue: number
  profileCompletion: number
}

const COLORS = [
  '#3b82f6',
  '#8b5cf6',
  '#10b981',
  '#f59e0b',
]

export default function AnalyticsPage() {

  const [timeframe, setTimeframe] =
    useState<'week' | 'month' | 'year'>('week')

  const [startup, setStartup] =
    useState<Startup | null>(null)

  const [messages, setMessages] =
    useState<Message[]>([])

  const [collaborations, setCollaborations] =
    useState<Collaboration[]>([])

  const [recommendations, setRecommendations] =
    useState<Recommendation[]>([])

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')


  // --------------------------------------------------
  // LOAD REAL DATA
  // --------------------------------------------------

  useEffect(() => {

    const loadAnalytics = async () => {

      try {

        setLoading(true)
        setError('')

        const email =
          localStorage.getItem('userEmail')

        if (!email) {
          throw new Error(
            'No logged-in user found'
          )
        }


        // Find current user's startup
        const startupResponse =
          await fetch(
            `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
          )

        if (!startupResponse.ok) {
          throw new Error(
            'Could not find your startup'
          )
        }

        const startupData =
          await startupResponse.json()

        setStartup(startupData)


        const startupName =
          startupData.startup_name


        // Load all real analytics sources
        const [
          messagesResponse,
          collaborationResponse,
          recommendationResponse,
        ] = await Promise.all([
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


        const messageData =
          messagesResponse.ok
            ? await messagesResponse.json()
            : []

        const collaborationData =
          collaborationResponse.ok
            ? await collaborationResponse.json()
            : []

        const recommendationData =
          recommendationResponse.ok
            ? await recommendationResponse.json()
            : []


        setMessages(messageData)
        setCollaborations(collaborationData)
        setRecommendations(
          Array.isArray(recommendationData)
            ? recommendationData
            : []
        )

      } catch (err) {

        console.error(
          'Failed to load analytics:',
          err
        )

        setError(
          err instanceof Error
            ? err.message
            : 'Could not load analytics'
        )

      } finally {

        setLoading(false)

      }

    }

    loadAnalytics()

  }, [])


  // --------------------------------------------------
  // REAL METRICS
  // --------------------------------------------------

  const analyticsData =
    useMemo<AnalyticsState>(() => {

      if (!startup) {

        return {
          messages: 0,
          sentMessages: 0,
          receivedMessages: 0,
          connectionRequests: 0,
          acceptedConnections: 0,
          servicesBooked: 0,
          revenue: 0,
          profileCompletion: 0,
        }

      }


      const sentMessages =
        messages.filter(
          (message) =>
            message.from_startup ===
            startup.startup_name
        ).length


      const receivedMessages =
        messages.filter(
          (message) =>
            message.to_startup ===
            startup.startup_name
        ).length


      const connectionRequests =
        collaborations.length


      const acceptedConnections =
        collaborations.filter(
          (item) =>
            item.status?.toLowerCase() ===
            'accepted'
        ).length


      // There is currently no real service-booking
      // collection in the available backend.
      const servicesBooked = 0
      const revenue = 0


      // Calculate profile completion from
      // actual startup profile fields.
      const profileFields = [
        startup.startup_name,
        startup.industry,
        startup.description,
        startup.services_offered?.length,
        startup.services_needed?.length,
        startup.funding_stage,
        startup.location,
        startup.mission,
        startup.vision,
        startup.tech_stack?.length,
      ]

      const completedFields =
        profileFields.filter(
          (field) =>
            field !== undefined &&
            field !== null &&
            field !== '' &&
            field !== 0
        ).length

      const profileCompletion =
        Math.round(
          (completedFields /
            profileFields.length) *
            100
        )


      return {
        messages:
          messages.length,

        sentMessages,

        receivedMessages,

        connectionRequests,

        acceptedConnections,

        servicesBooked,

        revenue,

        profileCompletion,
      }

    }, [
      startup,
      messages,
      collaborations,
    ])


  // --------------------------------------------------
  // ACTIVITY DATA
  // --------------------------------------------------

  const activityData = [
    {
      name: 'Messages',
      count: analyticsData.messages,
    },
    {
      name: 'Requests',
      count: analyticsData.connectionRequests,
    },
    {
      name: 'Accepted',
      count: analyticsData.acceptedConnections,
    },
    {
      name: 'Recommendations',
      count: recommendations.length,
    },
  ]


  // --------------------------------------------------
  // ENGAGEMENT DATA
  // --------------------------------------------------

  const engagementData =
    useMemo(() => {

      const values = [
        {
          name: 'Messages',
          value: analyticsData.messages,
        },
        {
          name: 'Connection Requests',
          value:
            analyticsData.connectionRequests,
        },
        {
          name: 'Accepted Connections',
          value:
            analyticsData.acceptedConnections,
        },
        {
          name: 'AI Recommendations',
          value:
            recommendations.length,
        },
      ]


      const total =
        values.reduce(
          (sum, item) =>
            sum + item.value,
          0
        )


      if (total === 0) {
        return values.map(
          (item) => ({
            ...item,
            percentage: 0,
          })
        )
      }


      return values.map(
        (item) => ({
          ...item,
          percentage:
            Math.round(
              (item.value / total) *
                100
            ),
        })
      )

    }, [
      analyticsData,
      recommendations,
    ])


  // --------------------------------------------------
  // CONVERSION FUNNEL
  // --------------------------------------------------

  const conversionData = [
    {
      stage: 'Messages',
      count: analyticsData.messages,
    },
    {
      stage: 'Requests',
      count:
        analyticsData.connectionRequests,
    },
    {
      stage: 'Accepted',
      count:
        analyticsData.acceptedConnections,
    },
    {
      stage: 'Services Booked',
      count:
        analyticsData.servicesBooked,
    },
  ]


  // --------------------------------------------------
  // TOP AI RECOMMENDATIONS
  // --------------------------------------------------

  const compatibilityScores =
    recommendations
      .slice()
      .sort(
        (a, b) =>
          (b.score_percentage ??
            ((b.score ?? 0) * 100)) -
          (a.score_percentage ??
            ((a.score ?? 0) * 100))
      )
      .slice(0, 5)
      .map((item) => ({
        company: item.startup,
        score:
          item.score_percentage ??
          Math.round(
            (item.score ?? 0) * 100
          ),
      }))


  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (loading) {

    return (
      <AppLayout>

        <div className="h-full flex items-center justify-center">

          <p className="text-muted-foreground">
            Loading analytics...
          </p>

        </div>

      </AppLayout>
    )

  }


  // --------------------------------------------------
  // ERROR
  // --------------------------------------------------

  if (error) {

    return (
      <AppLayout>

        <div className="h-full flex items-center justify-center">

          <div className="text-center">

            <h2 className="text-xl font-semibold mb-2">
              Analytics unavailable
            </h2>

            <p className="text-muted-foreground">
              {error}
            </p>

          </div>

        </div>

      </AppLayout>
    )

  }


  return (

    <AppLayout>

      <div className="h-full bg-background overflow-y-auto">

        <div className="p-6 max-w-7xl mx-auto">


          {/* HEADER */}

          <div className="flex items-center justify-between mb-8">

            <div>

              <h1 className="text-3xl font-bold text-foreground mb-2">
                Analytics
              </h1>

              <p className="text-muted-foreground">
                Track your startup's real activity and engagement
              </p>

            </div>


            <div className="flex gap-2">

              {(['week', 'month', 'year'] as const).map(
                (period) => (

                  <Button
                    key={period}
                    variant={
                      timeframe === period
                        ? 'default'
                        : 'outline'
                    }
                    size="sm"
                    onClick={() =>
                      setTimeframe(period)
                    }
                    className="capitalize"
                  >
                    {period}
                  </Button>

                )
              )}

            </div>

          </div>


          {/* KEY METRICS */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">


            {/* Messages */}

            <div className="bg-card border border-border rounded-xl p-6">

              <div className="flex items-center justify-between mb-4">

                <h3 className="text-sm font-semibold text-muted-foreground">
                  Messages
                </h3>

                <MessageSquare className="size-5 text-green-500" />

              </div>

              <div className="text-3xl font-bold text-foreground mb-1">
                {analyticsData.messages}
              </div>

              <p className="text-xs text-muted-foreground">
                {analyticsData.sentMessages} sent ·{' '}
                {analyticsData.receivedMessages} received
              </p>

            </div>


            {/* Connections */}

            <div className="bg-card border border-border rounded-xl p-6">

              <div className="flex items-center justify-between mb-4">

                <h3 className="text-sm font-semibold text-muted-foreground">
                  Connection Requests
                </h3>

                <Users className="size-5 text-purple-500" />

              </div>

              <div className="text-3xl font-bold text-foreground mb-1">
                {analyticsData.connectionRequests}
              </div>

              <p className="text-xs text-muted-foreground">
                {analyticsData.acceptedConnections} accepted
              </p>

            </div>


            {/* AI Matches */}

            <div className="bg-card border border-border rounded-xl p-6">

              <div className="flex items-center justify-between mb-4">

                <h3 className="text-sm font-semibold text-muted-foreground">
                  AI Recommendations
                </h3>

                <Eye className="size-5 text-blue-500" />

              </div>

              <div className="text-3xl font-bold text-foreground mb-1">
                {recommendations.length}
              </div>

              <p className="text-xs text-muted-foreground">
                Personalized startup matches
              </p>

            </div>


            {/* Services */}

            <div className="bg-card border border-border rounded-xl p-6">

              <div className="flex items-center justify-between mb-4">

                <h3 className="text-sm font-semibold text-muted-foreground">
                  Services Booked
                </h3>

                <ShoppingCart className="size-5 text-amber-500" />

              </div>

              <div className="text-3xl font-bold text-foreground mb-1">
                {analyticsData.servicesBooked}
              </div>

              <p className="text-xs text-muted-foreground">
                Booking data not available yet
              </p>

            </div>

          </div>


          {/* CHARTS */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">


            {/* Activity */}

            <div className="bg-card border border-border rounded-xl p-6">

              <h3 className="text-lg font-semibold text-foreground mb-1">
                Activity Overview
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                Real activity recorded for {startup?.startup_name}
              </p>

            <ResponsiveContainer
  width="100%"
  height={300}
>
  <BarChart data={activityData}>

    <CartesianGrid
      strokeDasharray="3 3"
    />

    <XAxis
      dataKey="name"
    />

    <YAxis />

    <Tooltip />

    <Bar
      dataKey="count"
      fill="#3b82f6"
      radius={[
        8,
        8,
        0,
        0,
      ]}
    />

  </BarChart>
</ResponsiveContainer> 

            </div>


            {/* Engagement */}

            <div className="bg-card border border-border rounded-xl p-6">

              <h3 className="text-lg font-semibold text-foreground mb-1">
                Engagement Breakdown
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                Based on available platform activity
              </p>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <PieChart>

                  <Pie
                    data={engagementData.filter((item) => item.value > 0)}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) =>
                      `${name}: ${percentage}%`
                    }
                    outerRadius={80}
                    dataKey="value"
                  >

                    {engagementData.filter((item) => item.value > 0).map((entry, index) => (

                        <Cell
                          key={`cell-${index}`}
                          fill={
                            COLORS[
                              index %
                                COLORS.length
                            ]
                          }
                        />

                      )
                    )}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>


          {/* CONVERSION + AI */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">


            {/* Conversion */}

            <div className="bg-card border border-border rounded-xl p-6">

              <h3 className="text-lg font-semibold text-foreground mb-1">
                Collaboration Funnel
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                Based on your actual platform activity
              </p>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <BarChart data={conversionData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="stage"
                    angle={-25}
                    textAnchor="end"
                    height={80}
                  />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="count"
                    fill="#8b5cf6"
                    radius={[
                      8,
                      8,
                      0,
                      0,
                    ]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>


            {/* AI */}

            <div className="bg-card border border-border rounded-xl p-6">

              <h3 className="text-lg font-semibold text-foreground mb-1">
                Top AI Recommendations
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                Highest-scoring matches for your startup
              </p>

              <div className="space-y-4">

                {compatibilityScores.length === 0 ? (

                  <p className="text-sm text-muted-foreground">
                    No recommendations available.
                  </p>

                ) : (

                  compatibilityScores.map(
                    (item) => (

                      <div
                        key={item.company}
                        className="flex items-center gap-4"
                      >

                        <span className="text-sm font-medium text-muted-foreground w-32 truncate">
                          {item.company}
                        </span>

                        <div className="flex-1 bg-secondary rounded-full h-2 overflow-hidden">

                          <div
                            className="bg-gradient-to-r from-primary to-accent h-full"
                            style={{
                              width: `${item.score}%`,
                            }}
                          />

                        </div>

                        <span className="text-sm font-semibold text-foreground w-12 text-right">
                          {item.score}%
                        </span>

                      </div>

                    )
                  )

                )}

              </div>

            </div>

          </div>


          {/* PERFORMANCE */}

          <div className="bg-card border border-border rounded-xl p-6">

            <h3 className="text-lg font-semibold text-foreground mb-4">
              Performance Metrics
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">


              <div className="border-l-4 border-blue-500 pl-4">

                <div className="text-2xl font-bold text-foreground">
                  {analyticsData.profileCompletion}%
                </div>

                <div className="text-sm text-muted-foreground">
                  Profile Completion
                </div>

              </div>


              <div className="border-l-4 border-purple-500 pl-4">

                <div className="text-2xl font-bold text-foreground">
                  N/A
                </div>

                <div className="text-sm text-muted-foreground">
                  Average Rating
                </div>

              </div>


              <div className="border-l-4 border-green-500 pl-4">

                <div className="text-2xl font-bold text-foreground">
                  N/A
                </div>

                <div className="text-sm text-muted-foreground">
                  Active Reviews
                </div>

              </div>


              <div className="border-l-4 border-amber-500 pl-4">

                <div className="text-2xl font-bold text-foreground">
                  N/A
                </div>

                <div className="text-sm text-muted-foreground">
                  Avg. Response Time
                </div>

              </div>

            </div>

          </div>


          {/* DATA NOTE */}

          <div className="mt-6 p-4 rounded-lg bg-secondary/50 border border-border">

            <p className="text-xs text-muted-foreground">
              Analytics are calculated from the activity currently
              recorded for your startup. Profile views, service
              bookings, ratings, reviews, and response-time history
              are not yet tracked by the backend, so they are not
              represented as fabricated values.
            </p>

          </div>

        </div>

      </div>

    </AppLayout>

  )
}