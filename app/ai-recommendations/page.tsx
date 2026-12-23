'use client'

import { useEffect, useMemo, useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Search, Sparkles } from 'lucide-react'

type Recommendation = {
  startup: string
  score: number
  score_percentage?: number
  reasons?: string[]
  matched_services?: string[]
}

export default function AIRecommendationsPage() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentStartup, setCurrentStartup] = useState('')

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        setLoading(true)
        setError('')

        const email = localStorage.getItem('userEmail')

        if (!email) {
          throw new Error('No logged-in user email found')
        }

        /*
         * Find the startup belonging to the logged-in user.
         * This prevents us from hardcoding "Astra AI".
         */
        const startupResponse = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(
            email
          )}`
        )

        if (!startupResponse.ok) {
          throw new Error("Could not find user's startup")
        }

        const startup = await startupResponse.json()

        if (!startup.startup_name) {
          throw new Error('Startup name not found')
        }

        setCurrentStartup(startup.startup_name)

        /*
         * Save the current startup name for other dashboard
         * components that use it.
         */
        localStorage.setItem(
          'startupName',
          startup.startup_name
        )

        /*
         * Ask the backend recommendation engine to calculate
         * matches for THIS startup.
         */
        const recommendationResponse = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/recommend/${encodeURIComponent(
            startup.startup_name
          )}`
        )

        if (!recommendationResponse.ok) {
          throw new Error(
            'Could not load AI recommendations'
          )
        }

        const data = await recommendationResponse.json()

        if (!Array.isArray(data)) {
          throw new Error(
            'Invalid recommendation data received'
          )
        }

        /*
         * Make sure the logged-in startup does not appear
         * as its own recommendation.
         */
        const filteredData = data.filter(
          (recommendation: Recommendation) =>
            recommendation.startup !== startup.startup_name
        )

        setRecommendations(filteredData)
      } catch (error) {
        console.error(
          'Recommendation error:',
          error
        )

        setError(
          error instanceof Error
            ? error.message
            : 'Could not load recommendations'
        )
      } finally {
        setLoading(false)
      }
    }

    loadRecommendations()
  }, [])

  /*
   * Search recommendations by startup name.
   */
  const filteredRecommendations = useMemo(() => {
    const search = searchTerm
      .toLowerCase()
      .trim()

    if (!search) {
      return recommendations
    }

    return recommendations.filter(
      (recommendation) =>
        recommendation.startup
          ?.toLowerCase()
          .includes(search)
    )
  }, [recommendations, searchTerm])

  /*
   * Loading state
   */
  if (loading) {
    return (
      <AppLayout>
        <div className="flex min-h-[500px] items-center justify-center">
          <p className="text-muted-foreground text-lg">
            Analyzing startup matches...
          </p>
        </div>
      </AppLayout>
    )
  }

  /*
   * Error state
   */
  if (error) {
    return (
      <AppLayout>
        <div className="flex min-h-[500px] items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">
              Recommendations unavailable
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
      <div className="max-w-5xl mx-auto p-8">

        {/* Header */}
        <div className="mb-8">

          <div className="flex items-center gap-3 mb-2">

            <Sparkles className="size-8 text-primary" />

            <h1 className="text-4xl font-bold">
              AI Recommendations
            </h1>

          </div>

          <p className="text-muted-foreground">
            Recommended startups for collaboration
          </p>

          {currentStartup && (
            <p className="text-sm text-muted-foreground mt-2">
              Personalized matches for{' '}
              <span className="font-semibold text-foreground">
                {currentStartup}
              </span>
            </p>
          )}

        </div>

        {/* Search */}
        <div className="relative mb-8">

          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={20}
          />

          <input
            type="text"
            placeholder="Search recommended startups..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />

        </div>

        {/* Result count */}
        <div className="mb-5">
          <p className="text-sm text-muted-foreground">
            Showing {filteredRecommendations.length}{' '}
            recommended startup
            {filteredRecommendations.length !== 1
              ? 's'
              : ''}
          </p>
        </div>

        {/* Recommendations */}
        {filteredRecommendations.length === 0 ? (

          <div className="border rounded-xl p-10 text-center">

            <Sparkles className="size-10 mx-auto mb-4 text-muted-foreground" />

            <h2 className="text-xl font-semibold mb-2">
              No recommendations found
            </h2>

            <p className="text-muted-foreground">
              Try a different search term.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            {filteredRecommendations.map(
              (recommendation, index) => {

                const percentage =
                  recommendation.score_percentage ??
                  Math.round(recommendation.score * 100)
                

                return (
                  <div
                    key={`${recommendation.startup}-${index}`}
                    className="border rounded-xl p-6 shadow-sm hover:shadow-md transition"
                  >

                    <div className="flex items-center justify-between gap-6">

                      <div className="flex items-center gap-4">

                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                          🚀
                        </div>

                        <div>

                          <h2 className="text-2xl font-bold">
                            {recommendation.startup}
                          </h2>

                          <div className="mt-4">
  <p className="font-semibold text-sm mb-2">
    Why this match?
  </p>

  <div className="space-y-1">
    {recommendation.reasons?.map(
      (reason: string, reasonIndex: number) => (
        <p
          key={reasonIndex}
          className="text-sm text-muted-foreground"
        >
          ✓ {reason}
        </p>
      )
    )}
  </div>

  {recommendation.matched_services?.length > 0 && (
    <div className="mt-3">
      <p className="font-semibold text-sm mb-1">
        Matched services
      </p>

      <div className="flex flex-wrap gap-2">
        {recommendation.matched_services.map(
          (service: string) => (
            <span
              key={service}
              className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs"
            >
              {service}
            </span>
          )
        )}
      </div>
    </div>
  )}
</div> 
                        </div>

                      </div>

                      <div className="text-right">

                        <div className="text-3xl font-bold text-primary">
                          {percentage}%
                        </div>

                        <p className="text-xs text-muted-foreground">
                          Match Score
                        </p>

                      </div>

                    </div>

                    {/* Score bar */}
                    <div className="mt-5">

                      <div className="h-2 rounded-full bg-muted overflow-hidden">

                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{
                            width: `${Math.min(
                              Math.max(percentage, 0),
                              100
                            )}%`,
                          }}
                        />

                      </div>

                    </div>

                  </div>
                )
              }
            )}

          </div>

        )}

      </div>
    </AppLayout>
  )
}  