'use client'

import { useEffect, useState } from 'react'
import { AppLayout } from '@/components/app-layout'

export default function CollaborationPage() {
  const [requests, setRequests] = useState<any[]>([])

  useEffect(() => {
    fetch("https://astra-ai-backend-rfrz.onrender.com/collaboration/HealthAI")
      .then((res) => res.json())
      .then((data) => {
        setRequests(data)
      })
  }, [])

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto p-8">

        <h1 className="text-4xl font-bold mb-8">
          Collaboration Requests
        </h1>

        {requests.length === 0 ? (
          <p>No collaboration requests found.</p>
        ) : (
          <div className="space-y-4">

            {requests.map((request, index) => (

              <div
                key={index}
                className="border rounded-xl p-6 shadow-sm"
              >

                <h2 className="text-xl font-bold">
                  {request.from_startup}
                </h2>

                <p className="mt-2">
                  {request.message}
                </p>

                <p className="mt-3">
                  <strong>Status:</strong> {request.status}
                </p>
            <div className="flex gap-3 mt-4">

  <button
    className="px-4 py-2 bg-green-600 text-white rounded-lg"
    onClick={async () => {

      await fetch("https://astra-ai-backend-rfrz.onrender.com/collaboration/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from_startup: request.from_startup,
          to_startup: request.to_startup,
          status: "Accepted"
        })
      })

      alert("Request Accepted!")

      window.location.reload()

    }}
  >
    Accept
  </button>

  <button
    className="px-4 py-2 bg-red-600 text-white rounded-lg"
    onClick={async () => {

      await fetch("https://astra-ai-backend-rfrz.onrender.com/collaboration/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from_startup: request.from_startup,
          to_startup: request.to_startup,
          status: "Rejected"
        })
      })

      alert("Request Rejected!")

      window.location.reload()

    }}
  >
    Reject
  </button>

</div>

              </div>

            ))}

          </div>
        )}

      </div>
    </AppLayout>
  )
}