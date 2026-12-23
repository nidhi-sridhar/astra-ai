'use client'

import { useEffect, useMemo, useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Button } from '@/components/ui/button'
import {
  Search,
  MapPin,
  MessageSquare,
  Briefcase,
} from 'lucide-react'

type MarketplaceService = {
  service_name: string
  provider: string
  provider_email: string
  category: string
  location: string
  provider_description: string
}

export default function MarketplacePage() {
  const [services, setServices] = useState<MarketplaceService[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    null
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'https://astra-ai-backend-rfrz.onrender.com/marketplace/services'
        )

        if (!response.ok) {
          throw new Error('Could not load marketplace services')
        }

        const data = await response.json()

        setServices(data)
      } catch (error) {
        console.error('Marketplace error:', error)

        setError(
          error instanceof Error
            ? error.message
            : 'Could not load marketplace'
        )
      } finally {
        setLoading(false)
      }
    }

    loadServices()
  }, [])

  /*
   * Categories come from the actual startup industries.
   * Nothing is hardcoded.
   */
  const categories = useMemo(() => {
    const categoryMap = new Map<string, number>()

    services.forEach((service) => {
      if (!service.category) return

      categoryMap.set(
        service.category,
        (categoryMap.get(service.category) || 0) + 1
      )
    })

    return Array.from(categoryMap.entries()).map(
      ([name, count]) => ({
        name,
        count,
      })
    )
  }, [services])

  const filteredServices = useMemo(() => {
    const search = searchTerm.toLowerCase().trim()

    return services.filter((service) => {

      const matchesSearch =
        !search ||
        service.service_name?.toLowerCase().includes(search) ||
        service.provider?.toLowerCase().includes(search) ||
        service.category?.toLowerCase().includes(search) ||
        service.location?.toLowerCase().includes(search)

      const matchesCategory =
        !selectedCategory ||
        service.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [services, searchTerm, selectedCategory])

  const handleMessage = (providerEmail: string) => {
    /*
     * Store the recipient so the Messages page can open
     * the correct conversation.
     */
    localStorage.setItem('messageRecipientEmail', providerEmail)

    window.location.href = '/messages'
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex min-h-[500px] items-center justify-center">
          <p className="text-muted-foreground">
            Loading marketplace...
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
            <h2 className="text-xl font-semibold mb-2">
              Marketplace unavailable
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
      <div className="p-8 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Service Marketplace
          </h1>

          <p className="text-muted-foreground">
            Discover services offered by startups in the Astra network
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />

            <input
              type="text"
              placeholder="Search services, startups, industries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-10">

          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">
              Browse Categories
            </h2>

            <span className="text-sm text-muted-foreground">
              {services.length} services
            </span>
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-3 rounded-lg border-2 transition-all ${
                selectedCategory === null
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <span className="text-sm font-medium">
                All
              </span>

              <span className="ml-2 text-xs text-muted-foreground">
                {services.length}
              </span>
            </button>

            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() =>
                  setSelectedCategory(category.name)
                }
                className={`px-4 py-3 rounded-lg border-2 transition-all ${
                  selectedCategory === category.name
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <span className="text-sm font-medium">
                  {category.name}
                </span>

                <span className="ml-2 text-xs text-muted-foreground">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-6">

          <p className="text-sm text-muted-foreground">
            Showing {filteredServices.length} services
          </p>

          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-sm text-primary hover:underline"
            >
              Clear category
            </button>
          )}
        </div>

        {/* Service Cards */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredServices.map((service, index) => (
              <div
                key={`${service.provider}-${service.service_name}-${index}`}
                className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >

                {/* Header */}
                <div className="bg-gradient-to-r from-primary/20 to-accent/20 p-8 flex items-center justify-center">
                  <Briefcase className="size-14 text-primary" />
                </div>

                {/* Content */}
                <div className="p-6">

                  {/* Provider */}
                  <div className="flex items-start gap-3 mb-4">

                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">
                        {service.provider?.charAt(0)?.toUpperCase()}
                      </span>
                    </div>

                    <div>
                      <p className="font-bold text-sm">
                        {service.provider}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {service.category}
                      </p>
                    </div>

                  </div>

                  {/* Service */}
                  <h3 className="font-bold text-lg mb-2">
                    {service.service_name}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {service.provider_description ||
                      `${service.provider} offers ${service.service_name}.`}
                  </p>

                  {/* Location */}
                  {service.location && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <MapPin className="size-4" />
                      {service.location}
                    </div>
                  )}

                  {/* Provider */}
                  <div className="border-t border-border pt-4 mb-4">
                    <p className="text-xs text-muted-foreground">
                      Offered by
                    </p>

                    <p className="font-medium text-sm">
                      {service.provider}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">

                    <Button
  className="flex-1"
  size="sm"
  onClick={async () => {
    try {
      const requesterEmail = localStorage.getItem("userEmail")

      if (!requesterEmail) {
        alert("Please log in again.")
        return
      }

      const response = await fetch(
        "https://astra-ai-backend-rfrz.onrender.com/marketplace/request-service",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            requester_email: requesterEmail,
            provider_email: service.provider_email,
            service_name: service.service_name,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to send service request"
        )
      }

      alert(data.message)
    } catch (error) {
      console.error("Service request error:", error)

      alert(
        error instanceof Error
          ? error.message
          : "Failed to send service request"
      )
    }
  }}
>

                      Request Service
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleMessage(service.provider_email)
                      }
                    >
                      <MessageSquare className="size-4 mr-2" />
                      Message
                    </Button>

                  </div>

                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-border rounded-lg">
            <Search className="size-10 mx-auto mb-4 text-muted-foreground" />

            <h3 className="font-semibold text-lg mb-2">
              No services found
            </h3>

            <p className="text-sm text-muted-foreground">
              Try a different search term or category.
            </p>
          </div>
        )}

      </div>
    </AppLayout>
  )
}