"use client"

import { useEffect, useState } from "react"
import { AppLayout } from "@/components/app-layout"
import {
  User,
  Lock,
  Eye,
  Bell,
  Moon,
  CreditCard,
  LogOut,
  Check,
} from "lucide-react"

const API = "https://astra-ai-backend-rfrz.onrender.com"

type Tab =
  | "profile"
  | "security"
  | "privacy"
  | "notifications"
  | "appearance"
  | "billing"
  | "account"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile")
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")

  const [profileData, setProfileData] = useState({
    companyName: "",
    email: "",
    phone: "",
    website: "",
    location: "",
    bio: "",
  })

  const [privacy, setPrivacy] = useState({
    profileVisibility: true,
    aiRecommendations: true,
    searchEngineIndexing: false,
    showEmail: true,
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    collaborationRequests: true,
    messageNotifications: true,
    weeklyDigest: false,
    marketplaceAlerts: true,
  })

  const [darkMode, setDarkMode] = useState(false)

  const showMessage = (text: string) => {
    setMessage(text)
    setTimeout(() => setMessage(""), 3000)
  }

  // --------------------------------
  // LOAD SETTINGS
  // --------------------------------
  useEffect(() => {
    const loadSettings = async () => {
      const email = localStorage.getItem("userEmail")

      if (!email) {
        showMessage("No logged-in user found.")
        setLoading(false)
        return
      }

      try {
        const response = await fetch(
          `${API}/settings/${encodeURIComponent(email)}`
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || "Failed to load settings")
        }

        const user = data.user || {}
        const startup = data.startup || {}

        setProfileData({
          companyName:
            startup.startup_name ||
            user.name ||
            "",
          email: user.email || email,
          phone: user.phone || "",
          website: user.website || "",
          location:
            startup.location ||
            user.location ||
            "",
          bio:
            startup.description ||
            user.bio ||
            "",
        })

        if (user.privacy) {
          setPrivacy({
            profileVisibility:
              user.privacy.profile_visibility ?? true,
            aiRecommendations:
              user.privacy.ai_recommendations ?? true,
            searchEngineIndexing:
              user.privacy.search_engine_indexing ?? false,
            showEmail:
              user.privacy.show_email ?? true,
          })
        }

        if (user.notifications) {
          setNotifications({
            emailNotifications:
              user.notifications.emailNotifications ?? true,
            pushNotifications:
              user.notifications.pushNotifications ?? true,
            collaborationRequests:
              user.notifications.collaborationRequests ?? true,
            messageNotifications:
              user.notifications.messageNotifications ?? true,
            weeklyDigest:
              user.notifications.weeklyDigest ?? false,
            marketplaceAlerts:
              user.notifications.marketplaceAlerts ?? true,
          })
        }

        if (user.two_factor_enabled !== undefined) {
          // security setting exists in backend
        }
      } catch (error) {
        console.error(error)
        showMessage("Could not load settings.")
      } finally {
        setLoading(false)
      }
    }

    loadSettings()
  }, [])

  // --------------------------------
  // SAVE PROFILE
  // --------------------------------
  const saveProfile = async () => {
    const currentEmail = localStorage.getItem("userEmail")

    if (!currentEmail) {
      showMessage("You are not logged in.")
      return
    }

    setSaving(true)

    try {
      const response = await fetch(`${API}/settings/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentEmail,
          ...profileData,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to save profile")
      }

      // Update stored email if it was changed
      if (data.email) {
        localStorage.setItem("userEmail", data.email)
      }

      showMessage("✓ Profile saved successfully!")
    } catch (error: any) {
      console.error(error)
      showMessage(error.message || "Failed to save profile.")
    } finally {
      setSaving(false)
    }
  }

  // --------------------------------
  // PASSWORD
  // --------------------------------
  const changePassword = async () => {
    const email = localStorage.getItem("userEmail")

    if (!email) return

    const currentPassword = window.prompt("Enter your current password:")
    if (!currentPassword) return

    const newPassword = window.prompt(
      "Enter your new password (minimum 6 characters):"
    )

    if (!newPassword) return

    try {
      const response = await fetch(`${API}/settings/password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          currentPassword,
          newPassword,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Password update failed")
      }

      showMessage("✓ Password updated successfully!")
    } catch (error: any) {
      showMessage(error.message || "Password update failed.")
    }
  }

  // --------------------------------
  // PRIVACY
  // --------------------------------
  const togglePrivacy = async (
    key: keyof typeof privacy
  ) => {
    const updated = {
      ...privacy,
      [key]: !privacy[key],
    }

    setPrivacy(updated)

    const email = localStorage.getItem("userEmail")

    if (!email) return

    try {
      await fetch(`${API}/settings/privacy`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          ...updated,
        }),
      })

      showMessage("✓ Privacy setting updated")
    } catch (error) {
      console.error(error)
      showMessage("Could not update privacy setting.")
    }
  }

  // --------------------------------
  // NOTIFICATIONS
  // --------------------------------
  const toggleNotification = async (
    key: keyof typeof notifications
  ) => {
    const updated = {
      ...notifications,
      [key]: !notifications[key],
    }

    setNotifications(updated)

    const email = localStorage.getItem("userEmail")

    if (!email) return

    try {
      await fetch(`${API}/settings/notifications`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          notifications: updated,
        }),
      })

      showMessage("✓ Notification preference updated")
    } catch (error) {
      console.error(error)
      showMessage("Could not update notification setting.")
    }
  }

  // --------------------------------
  // DARK MODE
  // --------------------------------
  const changeTheme = (dark: boolean) => {
    setDarkMode(dark)

    if (dark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }

    showMessage(dark ? "🌙 Dark mode enabled" : "☀️ Light mode enabled")
  }

  // --------------------------------
  // EXPORT DATA
  // --------------------------------
  const exportData = () => {
    const email = localStorage.getItem("userEmail")

    if (!email) return

    window.location.href =
      `${API}/settings/export/${encodeURIComponent(email)}`
  }

  // --------------------------------
  // DEACTIVATE
  // --------------------------------
  const deactivateAccount = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to deactivate your account?"
    )

    if (!confirmed) return

    const email = localStorage.getItem("userEmail")

    if (!email) return

    try {
      const response = await fetch(`${API}/settings/deactivate`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message)
      }

      showMessage("Account deactivated.")

      setTimeout(() => {
        localStorage.clear()
        window.location.href = "/login"
      }, 1500)
    } catch (error: any) {
      showMessage(error.message || "Could not deactivate account.")
    }
  }

  // --------------------------------
  // DELETE ACCOUNT
  // --------------------------------
  const deleteAccount = async () => {
    const confirmed = window.confirm(
      "⚠️ This will permanently delete your account and data. Continue?"
    )

    if (!confirmed) return

    const email = localStorage.getItem("userEmail")

    if (!email) return

    try {
      const response = await fetch(`${API}/settings/delete`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message)
      }

      localStorage.clear()

      alert("Account deleted successfully.")

      window.location.href = "/login"
    } catch (error: any) {
      showMessage(error.message || "Could not delete account.")
    }
  }

  const tabs = [
    { id: "profile" as Tab, label: "Profile Settings", icon: User },
    { id: "security" as Tab, label: "Security", icon: Lock },
    { id: "privacy" as Tab, label: "Privacy", icon: Eye },
    { id: "notifications" as Tab, label: "Notifications", icon: Bell },
    { id: "appearance" as Tab, label: "Appearance", icon: Moon },
    { id: "billing" as Tab, label: "Billing", icon: CreditCard },
    { id: "account" as Tab, label: "Account", icon: LogOut },
  ]

  if (loading) {
    return (
      <AppLayout>
        <div className="h-full flex items-center justify-center">
          <p className="text-muted-foreground">
            Loading settings...
          </p>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="h-full bg-background overflow-y-auto">
        <div className="max-w-6xl mx-auto p-6">

          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Settings
            </h1>

            <p className="text-muted-foreground">
              Manage your account, privacy, and preferences
            </p>
          </div>

          {/* SUCCESS / ERROR MESSAGE */}
          {message && (
            <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20 text-foreground">
              {message}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

            {/* SIDEBAR */}
            <div>
              <div className="bg-card border border-border rounded-xl overflow-hidden sticky top-6">
                <nav className="space-y-1 p-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                          activeTab === tab.id
                            ? "bg-primary text-primary-foreground"
                            : "text-foreground hover:bg-secondary"
                        }`}
                      >
                        <Icon className="size-4" />
                        {tab.label}
                      </button>
                    )
                  })}
                </nav>
              </div>
            </div>

            {/* CONTENT */}
            <div className="lg:col-span-3">
              <div className="bg-card border border-border rounded-xl p-6">

                {/* ================= PROFILE ================= */}
                {activeTab === "profile" && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold">
                      Profile Information
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                      {[
                        ["companyName", "Company Name"],
                        ["email", "Email"],
                        ["phone", "Phone"],
                        ["website", "Website"],
                        ["location", "Location"],
                      ].map(([key, label]) => (
                        <div key={key}>
                          <label className="block text-sm font-medium mb-2">
                            {label}
                          </label>

                          <input
                            type={
                              key === "email"
                                ? "email"
                                : key === "phone"
                                ? "tel"
                                : "text"
                            }
                            value={
                              profileData[
                                key as keyof typeof profileData
                              ]
                            }
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                [key]: e.target.value,
                              })
                            }
                            className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      ))}

                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Bio
                      </label>

                      <textarea
                        rows={4}
                        value={profileData.bio}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            bio: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={saveProfile}
                        disabled={saving}
                        className="px-5 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50"
                      >
                        <Check className="inline size-4 mr-2" />
                        {saving ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  </div>
                )}

                {/* ================= SECURITY ================= */}
                {activeTab === "security" && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold mb-6">
                      Security Settings
                    </h2>

                    <div className="border border-border rounded-lg p-4">
                      <h3 className="font-semibold mb-2">
                        Change Password
                      </h3>

                      <p className="text-sm text-muted-foreground mb-4">
                        Update your password to keep your account secure.
                      </p>

                      <button
                        type="button"
                        onClick={changePassword}
                        className="px-4 py-2 border border-border rounded-lg hover:bg-secondary"
                      >
                        Update Password
                      </button>
                    </div>

                    <div className="border border-border rounded-lg p-4">
                      <h3 className="font-semibold mb-2">
                        Two-Factor Authentication
                      </h3>

                      <p className="text-sm text-muted-foreground mb-4">
                        Add an extra layer of security to your account.
                      </p>

                      <button
                        type="button"
                        onClick={async () => {
                          const email =
                            localStorage.getItem("userEmail")

                          if (!email) return

                          try {
                            await fetch(
                              `${API}/settings/security`,
                              {
                                method: "PUT",
                                headers: {
                                  "Content-Type":
                                    "application/json",
                                },
                                body: JSON.stringify({
                                  email,
                                  twoFactorEnabled: true,
                                }),
                              }
                            )

                            showMessage(
                              "✓ Two-factor authentication enabled"
                            )
                          } catch {
                            showMessage(
                              "Could not enable 2FA."
                            )
                          }
                        }}
                        className="px-4 py-2 border border-border rounded-lg hover:bg-secondary"
                      >
                        Enable 2FA
                      </button>
                    </div>

                    <div className="border border-border rounded-lg p-4">
                      <h3 className="font-semibold mb-2">
                        Active Sessions
                      </h3>

                      <p className="text-sm text-muted-foreground mb-4">
                        Manage your active login sessions.
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          showMessage(
                            "Session management will be added with authentication tokens."
                          )
                        }
                        className="px-4 py-2 border border-border rounded-lg hover:bg-secondary"
                      >
                        View All Sessions
                      </button>
                    </div>
                  </div>
                )}

                {/* ================= PRIVACY ================= */}
                {activeTab === "privacy" && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold mb-6">
                      Privacy Settings
                    </h2>

                    {[
                      [
                        "profileVisibility",
                        "Profile Visibility",
                        "Allow other startups to view your profile",
                      ],
                      [
                        "aiRecommendations",
                        "AI Recommendations",
                        "Allow AI to analyze and recommend partners",
                      ],
                      [
                        "searchEngineIndexing",
                        "Search Engine Indexing",
                        "Allow search engines to index your profile",
                      ],
                      [
                        "showEmail",
                        "Show Email",
                        "Display your email to potential partners",
                      ],
                    ].map(([key, title, description]) => (
                      <div
                        key={key}
                        className="flex items-center justify-between border border-border rounded-lg p-4"
                      >
                        <div>
                          <h3 className="font-semibold">
                            {title}
                          </h3>

                          <p className="text-sm text-muted-foreground">
                            {description}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            togglePrivacy(
                              key as keyof typeof privacy
                            )
                          }
                          className={`w-12 h-7 rounded-full relative ${
                            privacy[
                              key as keyof typeof privacy
                            ]
                              ? "bg-primary"
                              : "bg-secondary"
                          }`}
                        >
                          <div
                            className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                              privacy[
                                key as keyof typeof privacy
                              ]
                                ? "right-1"
                                : "left-1"
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* ================= NOTIFICATIONS ================= */}
                {activeTab === "notifications" && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold mb-6">
                      Notification Preferences
                    </h2>

                    {Object.entries(notifications).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex items-center justify-between border border-border rounded-lg p-4"
                        >
                          <div>
                            <h3 className="font-semibold capitalize">
                              {key.replace(
                                /([A-Z])/g,
                                " $1"
                              )}
                            </h3>

                            <p className="text-sm text-muted-foreground">
                              Manage this notification preference.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              toggleNotification(
                                key as keyof typeof notifications
                              )
                            }
                            className={`w-12 h-7 rounded-full relative ${
                              value
                                ? "bg-primary"
                                : "bg-secondary"
                            }`}
                          >
                            <div
                              className={`absolute top-1 w-5 h-5 bg-white rounded-full ${
                                value
                                  ? "right-1"
                                  : "left-1"
                              }`}
                            />
                          </button>
                        </div>
                      )
                    )}
                  </div>
                )}

                {/* ================= APPEARANCE ================= */}
                {activeTab === "appearance" && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold">
                      Appearance
                    </h2>

                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => changeTheme(false)}
                        className={`p-6 border-2 rounded-lg ${
                          !darkMode
                            ? "border-primary bg-secondary"
                            : "border-border"
                        }`}
                      >
                        <div className="text-3xl mb-2">
                          ☀️
                        </div>
                        <span className="font-semibold">
                          Light Mode
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => changeTheme(true)}
                        className={`p-6 border-2 rounded-lg ${
                          darkMode
                            ? "border-primary bg-secondary"
                            : "border-border"
                        }`}
                      >
                        <div className="text-3xl mb-2">
                          🌙
                        </div>
                        <span className="font-semibold">
                          Dark Mode
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                {/* ================= BILLING ================= */}
                {activeTab === "billing" && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold">
                      Billing & Subscription
                    </h2>

                    <div className="border border-border rounded-lg p-6">
                      <h3 className="font-bold text-lg">
                        Pro Plan
                      </h3>

                      <p className="text-sm text-muted-foreground mt-1">
                        $99/month
                      </p>

                      <div className="mt-6 flex gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            showMessage(
                              "Invoice history will be available once billing is connected."
                            )
                          }
                          className="px-4 py-2 border border-border rounded-lg hover:bg-secondary"
                        >
                          View Invoice History
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            showMessage(
                              "Subscription cancellation requires the billing provider to be connected."
                            )
                          }
                          className="px-4 py-2 border border-red-600 text-red-600 rounded-lg"
                        >
                          Cancel Subscription
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* ================= ACCOUNT ================= */}
                {activeTab === "account" && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold mb-6">
                      Account Management
                    </h2>

                    <div className="border border-border rounded-lg p-4">
                      <h3 className="font-semibold mb-2">
                        Export Data
                      </h3>

                      <p className="text-sm text-muted-foreground mb-4">
                        Download your account data.
                      </p>

                      <button
                        type="button"
                        onClick={exportData}
                        className="px-4 py-2 border border-border rounded-lg hover:bg-secondary"
                      >
                        Export My Data
                      </button>
                    </div>

                    <div className="border border-border rounded-lg p-4">
                      <h3 className="font-semibold mb-2">
                        Deactivate Account
                      </h3>

                      <p className="text-sm text-muted-foreground mb-4">
                        Temporarily deactivate your account.
                      </p>

                      <button
                        type="button"
                        onClick={deactivateAccount}
                        className="px-4 py-2 border border-amber-600 text-amber-600 rounded-lg"
                      >
                        Deactivate Account
                      </button>
                    </div>

                    <div className="border border-red-600/30 rounded-lg p-4">
                      <h3 className="font-semibold text-red-600 mb-2">
                        Delete Account
                      </h3>

                      <p className="text-sm text-muted-foreground mb-4">
                        Permanently delete your account and all associated data.
                      </p>

                      <button
                        type="button"
                        onClick={deleteAccount}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                      >
                        Delete Account Permanently
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}