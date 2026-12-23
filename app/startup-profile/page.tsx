'use client'

import { useEffect, useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Button } from '@/components/ui/button'
import {
  Star,
  MapPin,
  Briefcase,
  Users,
  MessageSquare,
  Share2,
  Edit,
} from 'lucide-react'

export default function StartupProfilePage() {
  const [startup, setStartup] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [isEditing, setIsEditing] = useState(false)
const [isSaving, setIsSaving] = useState(false)

const [editForm, setEditForm] = useState({
  startup_name: '',
  industry: '',
  description: '',
  services_offered: '',
  services_needed: '',
  funding_stage: '',
  location: '',
})

  useEffect(() => {
    const loadStartup = async () => {
      try {
        setLoading(true)
        setError('')

        const params = new URLSearchParams(window.location.search)
        const startupName = params.get('name')

        const email = localStorage.getItem('userEmail')

        if (!email) {
          throw new Error('No logged-in user email found')
        }

        /*
         * If ?name=... exists:
         * Load that startup.
         *
         * Otherwise:
         * Load the startup belonging to the logged-in user.
         */
        let response: Response

        if (startupName) {
          response = await fetch(
            `https://astra-ai-backend-rfrz.onrender.com/startup/${encodeURIComponent(startupName)}`
          )
        } else {
          response = await fetch(
            `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
          )
        }

        if (!response.ok) {
          throw new Error('Could not find startup')
        }

        const data = await response.json()

        setStartup(data)

        // Save startup name so other dashboard components can use it.
        if (data.startup_name) {
          localStorage.setItem('startupName', data.startup_name)
        }
      } catch (err) {
        console.error('Failed to load startup:', err)

        setError(
          err instanceof Error
            ? err.message
            : 'Failed to load startup profile'
        )
      } finally {
        setLoading(false)
      }
    }

    loadStartup()
  }, [])

  /*
   * Loading state
   */
  if (loading) {
    return (
      <AppLayout>
        <div className="flex min-h-[500px] items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </AppLayout>
    )
  }

  /*
   * Error state
   */
  if (error || !startup) {
    return (
      <AppLayout>
        <div className="flex min-h-[500px] items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">
              Unable to load startup
            </h2>

            <p className="text-muted-foreground">
              {error || 'Startup profile not found.'}
            </p>
          </div>
        </div>
      </AppLayout>
    )
  }

  /*
   * Determine whether this is the logged-in user's own startup.
   *
   * We compare the startup's owner_email with the logged-in user's email.
   * This means we do NOT hardcode "Astra AI".
   */
  const loggedInEmail = localStorage.getItem('userEmail')

  const isOwnStartup =
    !!loggedInEmail &&
    !!startup.owner_email &&
    startup.owner_email.toLowerCase() === loggedInEmail.toLowerCase()

  /*
   * Request collaboration with this startup.
   *
   * Only available when viewing another startup.
   */
  const handleRequestCollaboration = async () => {
    try {
      const email = localStorage.getItem('userEmail')

      if (!email) {
        alert('Please log in again.')
        return
      }

      // Find the logged-in user's startup.
      const myStartupResponse = await fetch(
        `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
      )

      if (!myStartupResponse.ok) {
        throw new Error('Could not find your startup')
      }

      const myStartup = await myStartupResponse.json()

      // Prevent accidental self-collaboration.
      if (myStartup.startup_name === startup.startup_name) {
        alert('You cannot send a collaboration request to your own startup.')
        return
      }

      const response = await fetch(
        'https://astra-ai-backend-rfrz.onrender.com/collaboration/request',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from_startup: myStartup.startup_name,
            to_startup: startup.startup_name,
            message:
              'We would like to collaborate with your startup.',
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send collaboration request')
      }

      alert(data.message || 'Collaboration request sent successfully.')
    } catch (err) {
      console.error('Collaboration request failed:', err)

      alert(
        err instanceof Error
          ? err.message
          : 'Failed to send collaboration request.'
      )
    }
  }

  /*
   * Share startup profile
   */
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      alert('Profile link copied!')
    } catch {
      alert('Could not copy profile link.')
    }
  }

  const handleEdit = () => {
  setEditForm({
    startup_name: startup.startup_name || '',
    industry: startup.industry || '',
    description: startup.description || '',
    services_offered: (startup.services_offered || []).join('\n'),
    services_needed: (startup.services_needed || []).join('\n'),
    funding_stage: startup.funding_stage || '',
    location: startup.location || '',
  })

  setIsEditing(true)
}

const handleCancelEdit = () => {
  setIsEditing(false)
}

const handleSaveProfile = async () => {
  const email = localStorage.getItem('userEmail')

  if (!email) {
    alert('Please log in again.')
    return
  }

  if (!editForm.startup_name.trim()) {
    alert('Startup name cannot be empty.')
    return
  }

  try {
    setIsSaving(true)

    const response = await fetch(
      'https://astra-ai-backend-rfrz.onrender.com/startup/update',
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          owner_email: email,
          startup_name: editForm.startup_name.trim(),
          industry: editForm.industry.trim(),
          description: editForm.description.trim(),
          services_offered: editForm.services_offered
            .split('\n')
            .map(item => item.trim())
            .filter(Boolean),
          services_needed: editForm.services_needed
            .split('\n')
            .map(item => item.trim())
            .filter(Boolean),
          funding_stage: editForm.funding_stage.trim(),
          location: editForm.location.trim(),
        }),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update profile.')
    }

    setStartup(data.startup)

    localStorage.setItem('startupName', data.startup.startup_name)

    setIsEditing(false)
    alert('Startup profile updated successfully!')

  } catch (err) {
    console.error('Profile update failed:', err)
    alert(err instanceof Error ? err.message : 'Failed to update profile.')
  } finally {
    setIsSaving(false)
  }
}

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">

        {/* Cover Banner */}
        <div className="h-40 relative bg-gradient-to-r from-blue-500 to-purple-600" />

        {/* Profile Header */}
        <div className="px-8 pb-8">

          <div className="relative -mt-10 mb-6 flex items-center gap-6">

            {/* Startup Icon */}
            <div className="w-28 h-28 rounded-3xl bg-white shadow-lg border flex items-center justify-center text-6xl">
              🚀
            </div>

            {/* Startup Name */}
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">
                {startup.startup_name}
              </h1>

              <p className="text-lg text-muted-foreground max-w-md">
                AI-powered startup collaboration platform
              </p>
            </div>

            {/* Header Actions */}
            <div className="flex gap-2">

              <Button
                variant="outline"
                onClick={handleShare}
              >
                <Share2 className="size-4 mr-2" />
                Share
              </Button>

              {/* Edit only on own profile */}
              {isOwnStartup && (
                <Button onClick={handleEdit}>
                   <Edit className="size-4 mr-2" />
                    Edit Profile
                </Button>
              )}

            </div>
          </div>
          {isEditing && (
  <div className="mb-8 rounded-xl border p-6 bg-card">
    <h2 className="text-xl font-bold mb-6">
      Edit Startup Profile
    </h2>

    <div className="space-y-4">

      <div>
        <label className="block text-sm font-medium mb-2">Startup Name</label>
        <input
          className="w-full border rounded-lg p-3 bg-background"
          value={editForm.startup_name}
          onChange={(e) => setEditForm({ ...editForm, startup_name: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Industry</label>
        <input
          className="w-full border rounded-lg p-3 bg-background"
          value={editForm.industry}
          onChange={(e) => setEditForm({ ...editForm, industry: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Description</label>
        <textarea
          className="w-full border rounded-lg p-3 bg-background"
          rows={4}
          value={editForm.description}
          onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Services Offered (one per line)</label>
        <textarea
          className="w-full border rounded-lg p-3 bg-background"
          rows={3}
          value={editForm.services_offered}
          onChange={(e) => setEditForm({ ...editForm, services_offered: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Services Needed (one per line)</label>
        <textarea
          className="w-full border rounded-lg p-3 bg-background"
          rows={3}
          value={editForm.services_needed}
          onChange={(e) => setEditForm({ ...editForm, services_needed: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Funding Stage</label>
        <input
          className="w-full border rounded-lg p-3 bg-background"
          value={editForm.funding_stage}
          onChange={(e) => setEditForm({ ...editForm, funding_stage: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Location</label>
        <input
          className="w-full border rounded-lg p-3 bg-background"
          value={editForm.location}
          onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button onClick={handleSaveProfile} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>

        <Button
          variant="outline"
          onClick={handleCancelEdit}
          disabled={isSaving}
        >
          Cancel
        </Button>
      </div>

    </div>
  </div>
)}
          {/* Quick Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

            <div className="flex items-center gap-2">
              <MapPin className="size-4 text-muted-foreground" />
              <span className="text-sm">
                {startup.location || 'Not specified'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Briefcase className="size-4 text-muted-foreground" />
              <span className="text-sm">
                {startup.industry || 'Not specified'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Users className="size-4 text-muted-foreground" />
              <span className="text-sm">
                Growing Team
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Star className="size-4 fill-yellow-400 text-yellow-400" />

              <span className="text-sm">
                ⭐ New Startup
              </span>
            </div>

          </div>

          {/* Actions for OTHER startups only */}
          {!isOwnStartup && (
            <div className="flex gap-3 mb-8">

              <Button size="lg">
                <MessageSquare className="size-4 mr-2" />
                Message
              </Button>

              <Button
                variant="outline"
                size="lg"
              >
                Connect
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleRequestCollaboration}
              >
                Request Collaboration
              </Button>

            </div>
          )}

          {/* About */}
          <div className="border-t border-border pt-8 mb-8">

            <h2 className="text-2xl font-bold mb-4">
              About
            </h2>

            <p className="text-muted-foreground mb-6">
              {startup.description || 'No description available.'}
            </p>

            <div className="grid md:grid-cols-2 gap-8">

              <div>
                <h3 className="font-bold mb-2">
                  Mission
                </h3>

                <p className="text-muted-foreground">
                  Connecting startups with the right partners and opportunities.
                </p>
              </div>

              <div>
                <h3 className="font-bold mb-2">
                  Vision
                </h3>

                <p className="text-muted-foreground">
                  To build the world's smartest startup collaboration ecosystem.
                </p>
              </div>

            </div>
          </div>

          {/* Tech Stack */}
          <div className="border-t border-border pt-8 mb-8">

            <h2 className="text-2xl font-bold mb-4">
              Tech Stack
            </h2>

            <div className="flex flex-wrap gap-2">

              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                Coming Soon
              </span>

            </div>
          </div>

          {/* Services */}
          <div className="grid md:grid-cols-2 gap-8 mb-8 border-t border-border pt-8">

            {/* Services Offered */}
            <div>

              <h3 className="font-bold mb-4">
                Services Offered
              </h3>

              <ul className="space-y-2">

                {(startup.services_offered || []).map(
                  (service: string) => (
                    <li
                      key={service}
                      className="flex items-center gap-2"
                    >
                      <span className="text-primary">
                        +
                      </span>

                      {service}
                    </li>
                  )
                )}

                {(!startup.services_offered ||
                  startup.services_offered.length === 0) && (
                  <li className="text-sm text-muted-foreground">
                    No services listed.
                  </li>
                )}

              </ul>
            </div>

            {/* Services Needed */}
            <div>

              <h3 className="font-bold mb-4">
                Services Needed
              </h3>

              <ul className="space-y-2">

                {(startup.services_needed || []).map(
                  (service: string) => (
                    <li
                      key={service}
                      className="flex items-center gap-2"
                    >
                      <span className="text-primary">
                        →
                      </span>

                      {service}
                    </li>
                  )
                )}

                {(!startup.services_needed ||
                  startup.services_needed.length === 0) && (
                  <li className="text-sm text-muted-foreground">
                    No services listed.
                  </li>
                )}

              </ul>
            </div>

          </div>

        </div>
      </div>
    </AppLayout>
  )
}
