'use client'

import { useEffect, useMemo, useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Button } from '@/components/ui/button'
import { MapPin, Briefcase, Search } from 'lucide-react'

type Startup = {
  startup_name?: string
  description?: string
  industry?: string
  location?: string
  funding_stage?: string
  services_offered?: string[]
}

export default function DirectoryPage() {
  const [startups, setStartups] = useState<Startup[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const loadStartups = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'https://astra-ai-backend-rfrz.onrender.com/startups'
        )

        if (!response.ok) {
          throw new Error('Could not load startups')
        }

        const data = await response.json()

        if (!Array.isArray(data)) {
          throw new Error('Invalid startup data received')
        }

        setStartups(data)
      } catch (error) {
        console.error('Directory error:', error)

        setError(
          error instanceof Error
            ? error.message
            : 'Could not load startups'
        )
      } finally {
        setLoading(false)
      }
    }

    loadStartups()
  }, [])

  const filteredStartups = useMemo(() => {
    const search = searchTerm.toLowerCase().trim()

    if (!search) {
      return startups
    }

    return startups.filter((startup) => {
      return (
        startup.startup_name?.toLowerCase().includes(search) ||
        startup.description?.toLowerCase().includes(search) ||
        startup.industry?.toLowerCase().includes(search) ||
        startup.location?.toLowerCase().includes(search) ||
        startup.funding_stage?.toLowerCase().includes(search) ||
        startup.services_offered?.some((service) =>
          service.toLowerCase().includes(search)
        )
      )
    })
  }, [startups, searchTerm])

  if (loading) {
    return (
      <AppLayout>
        <div className="flex min-h-[500px] items-center justify-center">
          <p className="text-muted-foreground text-lg">
            Loading startups...
          </p>
        </div>
      </AppLayout>
    )
  }

  if (error) {
    return (
      <AppLayout>
        <div className="flex min-h-[500px] items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">
              Directory unavailable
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
      <div className="max-w-7xl mx-auto p-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Startup Directory
          </h1>

          <p className="text-muted-foreground">
            Discover innovative startups on Astra AI.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-xl mb-8">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={20}
          />

          <input
            type="text"
            placeholder="Search startups, industries, locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border bg-background px-12 py-3 outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Results count */}
        <div className="mb-6 text-sm text-muted-foreground">
          Showing {filteredStartups.length} startup
          {filteredStartups.length !== 1 ? 's' : ''}
        </div>

        {/* No results */}
        {filteredStartups.length === 0 ? (
          <div className="border rounded-xl p-10 text-center">
            <h2 className="text-xl font-semibold mb-2">
              No startups found
            </h2>

            <p className="text-muted-foreground">
              Try searching for a different startup, industry, or location.
            </p>
          </div>
        ) : (

          /* Startup cards */
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredStartups.map((startup, index) => (

              <div
                key={startup.startup_name || index}
                className="border rounded-xl p-6 shadow-sm hover:shadow-lg transition bg-card"
              >

                {/* Icon */}
                <div className="text-5xl mb-4">
                  🚀
                </div>

                {/* Startup name */}
                <h2 className="text-2xl font-bold mb-2">
                  {startup.startup_name || 'Unnamed Startup'}
                </h2>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-5 line-clamp-3">
                  {startup.description ||
                    'No description available.'}
                </p>

                {/* Industry */}
                {startup.industry && (
                  <div className="flex items-center gap-2 mb-3">
                    <Briefcase size={16} />
                    <span>{startup.industry}</span>
                  </div>
                )}

                {/* Location */}
                {startup.location && (
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={16} />
                    <span>{startup.location}</span>
                  </div>
                )}

                {/* Funding */}
                {startup.funding_stage && (
                  <div className="mb-4">
                    <span className="font-semibold">
                      Funding:
                    </span>{' '}
                    {startup.funding_stage}
                  </div>
                )}

                {/* Services */}
                {Array.isArray(startup.services_offered) &&
                  startup.services_offered.length > 0 && (
                    <div className="mb-5">

                      <p className="font-semibold mb-2">
                        Services Offered
                      </p>

                      <div className="flex flex-wrap gap-2">

                        {startup.services_offered.map(
                          (service) => (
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

                {/* View Profile */}
                <Button
                  className="w-full"
                  onClick={() =>
                    window.location.href =
                      `/startup-profile?name=${encodeURIComponent(
                        startup.startup_name || ''
                      )}`
                  }
                >
                  View Profile
                </Button>

              </div>

            ))}

          </div>
        )}

      </div>
    </AppLayout>
  )
}