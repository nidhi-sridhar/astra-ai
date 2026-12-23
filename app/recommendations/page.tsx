'use client'

import { useEffect, useState } from 'react'

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<any[]>([])

  useEffect(() => {
  fetch("https://astra-ai-backend-rfrz.onrender.com/recommend/Astra AI")
    .then((res) => res.json())
    .then((data) => {
      console.log(data)
      setRecommendations(data)
    })
    .catch((err) => {
      console.error(err)
    })
}, [])
  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Recommended Startups
      </h1>

      {Array.isArray(recommendations) &&
        recommendations.map((startup, index) => (
        <div
          key={index}
          className="border rounded-xl p-5 mb-4 shadow-sm"
        >
          <h2 className="text-xl font-semibold">
            {startup.startup}
          </h2>

          <p className="text-gray-600 mt-2">
            Match Score: {(startup.score * 100).toFixed(0)}%
          </p>
        </div>
      ))}
    </div>
  )
}