'use client'
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"


export default function StartupPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    startup_name: '',
    owner_email: '',
    industry: '',
    description: '',
    services_offered: '',
    services_needed: '',
    funding_stage: '',
    location: '',
  })

 
  useEffect(() => {
  const email = localStorage.getItem("userEmail")

  if (email) {
    setFormData((prev) => ({
      ...prev,
      owner_email: email,
    }))
  }
}, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  try {
    const response = await fetch("https://astra-ai-backend-rfrz.onrender.com/startup/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        owner_email: localStorage.getItem("userEmail"),
      }),
    })

    const data = await response.json()

    if (response.ok) {
      alert(data.message)
      router.push("/dashboard")
    } else {
      alert(data.message || "Unable to create startup profile")
    }
  } catch (error) {
    alert("Unable to connect to backend")
  }
}

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Create Startup Profile
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="startup_name"
          placeholder="Startup Name"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          name="industry"
          placeholder="Industry"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          name="services_offered"
          placeholder="Services Offered"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          name="services_needed"
          placeholder="Services Needed"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          name="funding_stage"
          placeholder="Funding Stage"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          name="location"
          placeholder="Location"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Save Startup
        </button>

      </form>
    </div>
  )
}