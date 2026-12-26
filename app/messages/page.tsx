'use client'

import { useEffect, useMemo, useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import {
  Search,
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  Info,
} from 'lucide-react'

type Startup = {
  startup_name: string
  owner_email?: string
  industry?: string
  description?: string
}

type Message = {
  from_startup: string
  to_startup: string
  message: string
}

type Conversation = {
  startup_name: string
  lastMessage: string
}

const EMOJIS = [
  '😀',
  '😂',
  '❤️',
  '👍',
  '🎉',
  '🔥',
  '💯',
  '😍',
  '🤔',
  '👌',
  '🚀',
  '💡',
]

export default function MessagesPage() {

  const [myStartup, setMyStartup] = useState<Startup | null>(null)

  const [startups, setStartups] = useState<Startup[]>([])

  const [allMessages, setAllMessages] = useState<Message[]>([])

  const [selectedStartup, setSelectedStartup] = useState('')

  const [messageInput, setMessageInput] = useState('')

  const [searchQuery, setSearchQuery] = useState('')

  const [showEmojiPicker, setShowEmojiPicker] = useState(false)

  const [loading, setLoading] = useState(true)

  const [sending, setSending] = useState(false)

  const [error, setError] = useState('')


  // --------------------------------------------------
  // Load logged-in startup
  // --------------------------------------------------

  useEffect(() => {

    const loadData = async () => {

      try {

        setLoading(true)
        setError('')

        const email = localStorage.getItem('userEmail')

        if (!email) {
          throw new Error('No logged-in user found')
        }

        // Get current user's startup
        const startupResponse = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/startup/by-owner/${encodeURIComponent(email)}`
        )

        if (!startupResponse.ok) {
          throw new Error('Could not find your startup')
        }

        const startup = await startupResponse.json()

        setMyStartup(startup)


        // Get all startups
        const startupsResponse = await fetch(
          'https://astra-ai-backend-rfrz.onrender.com/startups'
        )

        if (!startupsResponse.ok) {
          throw new Error('Could not load startups')
        }

        const startupData = await startupsResponse.json()

        setStartups(startupData)


        // Get all messages involving current startup
        const messagesResponse = await fetch(
          `https://astra-ai-backend-rfrz.onrender.com/messages/${encodeURIComponent(
            startup.startup_name
          )}`
        )

        if (!messagesResponse.ok) {
          throw new Error('Could not load messages')
        }

        const messageData = await messagesResponse.json()

        setAllMessages(messageData)


        // --------------------------------------------------
        // If Marketplace sent us here with a recipient email,
        // automatically open that startup
        // --------------------------------------------------

       const recipientStartup =
  localStorage.getItem('messageRecipientStartup')

if (recipientStartup) {
  setSelectedStartup(recipientStartup)
  localStorage.removeItem('messageRecipientStartup')
} else {
  const recipientEmail =
    localStorage.getItem('messageRecipientEmail')

  if (recipientEmail) {
    const recipient = startupData.find(
      (item: Startup) =>
        item.owner_email?.toLowerCase() ===
        recipientEmail.toLowerCase()
    )

    if (recipient) {
      setSelectedStartup(recipient.startup_name)
    }

    localStorage.removeItem('messageRecipientEmail')
  }
}

      } catch (err) {

        console.error('Failed to load messages:', err)

        setError(
          err instanceof Error
            ? err.message
            : 'Could not load messages'
        )

      } finally {

        setLoading(false)

      }

    }

    loadData()

  }, [])


  // --------------------------------------------------
  // Build conversation list from real messages
  // --------------------------------------------------

  const conversations = useMemo(() => {

    if (!myStartup) return []

    const map = new Map<string, Conversation>()

    allMessages.forEach((msg) => {

      let otherStartup = ''

      if (msg.from_startup === myStartup.startup_name) {
        otherStartup = msg.to_startup
      } else if (msg.to_startup === myStartup.startup_name) {
        otherStartup = msg.from_startup
      }

      if (!otherStartup) return

      map.set(otherStartup, {
        startup_name: otherStartup,
        lastMessage: msg.message,
      })

    })

    return Array.from(map.values())

  }, [allMessages, myStartup])


  // --------------------------------------------------
  // Search conversations
  // --------------------------------------------------

  const filteredConversations = conversations.filter(
    (conversation) =>
      conversation.startup_name
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
  )


  // --------------------------------------------------
  // Messages for selected conversation
  // --------------------------------------------------

  const selectedMessages = useMemo(() => {

    if (!myStartup || !selectedStartup) {
      return []
    }

    return allMessages.filter(
      (msg) =>
        (
          msg.from_startup === myStartup.startup_name &&
          msg.to_startup === selectedStartup
        ) ||
        (
          msg.from_startup === selectedStartup &&
          msg.to_startup === myStartup.startup_name
        )
    )

  }, [
    allMessages,
    myStartup,
    selectedStartup,
  ])


  // --------------------------------------------------
  // Find startup information
  // --------------------------------------------------

  const selectedStartupData = startups.find(
    (startup) =>
      startup.startup_name === selectedStartup
  )


  // --------------------------------------------------
  // Send message
  // --------------------------------------------------

  const handleSendMessage = async () => {

    if (
      !messageInput.trim() ||
      !myStartup ||
      !selectedStartup ||
      sending
    ) {
      return
    }

    try {

      setSending(true)

      const response = await fetch(
        'https://astra-ai-backend-rfrz.onrender.com/message/send',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from_startup: myStartup.startup_name,
            to_startup: selectedStartup,
            message: messageInput.trim(),
          }),
        }
      )

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      const newMessage: Message = {
        from_startup: myStartup.startup_name,
        to_startup: selectedStartup,
        message: messageInput.trim(),
      }

      setAllMessages((previous) => [
        ...previous,
        newMessage,
      ])

      setMessageInput('')

    } catch (err) {

      console.error('Failed to send message:', err)

      alert('Could not send message')

    } finally {

      setSending(false)

    }

  }


  // --------------------------------------------------
  // Emoji
  // --------------------------------------------------

  const handleEmojiSelect = (emoji: string) => {

    setMessageInput(
      (previous) => previous + emoji
    )

    setShowEmojiPicker(false)

  }


  // --------------------------------------------------
  // Loading
  // --------------------------------------------------

  if (loading) {

    return (
      <AppLayout>

        <div className="h-full flex items-center justify-center">

          <p className="text-muted-foreground">
            Loading messages...
          </p>

        </div>

      </AppLayout>
    )

  }


  // --------------------------------------------------
  // Error
  // --------------------------------------------------

  if (error) {

    return (
      <AppLayout>

        <div className="h-full flex items-center justify-center">

          <div className="text-center">

            <h2 className="text-xl font-semibold mb-2">
              Messages unavailable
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

      <div className="h-full bg-background overflow-hidden">

        <div className="flex h-full">


          {/* ========================================= */}
          {/* CONVERSATION LIST */}
          {/* ========================================= */}

          <div className="w-80 border-r border-border flex flex-col bg-card">

            <div className="p-6 border-b border-border">

              <h1 className="text-2xl font-bold mb-4">
                Messages
              </h1>

              <div className="relative">

                <Search className="absolute left-3 top-3 size-5 text-muted-foreground" />

                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />

              </div>

            </div>


            <div className="flex-1 overflow-y-auto">

              {filteredConversations.length === 0 ? (

                <div className="p-6 text-center">

                  <div className="text-4xl mb-3">
                    💬
                  </div>

                  <p className="text-sm text-muted-foreground">
                    No conversations yet.
                  </p>

                </div>

              ) : (

                filteredConversations.map(
                  (conversation) => (

                    <button
                      key={conversation.startup_name}
                      onClick={() =>
                        setSelectedStartup(
                          conversation.startup_name
                        )
                      }
                      className={`w-full px-4 py-4 border-b border-border text-left hover:bg-secondary ${
                        selectedStartup ===
                        conversation.startup_name
                          ? 'bg-secondary'
                          : ''
                      }`}
                    >

                      <div className="flex items-center gap-3">

                        <div className="size-11 rounded-full bg-primary/10 flex items-center justify-center text-xl">
                          🚀
                        </div>

                        <div className="flex-1 min-w-0">

                          <p className="font-semibold truncate">
                            {conversation.startup_name}
                          </p>

                          <p className="text-xs text-muted-foreground truncate">
                            {conversation.lastMessage}
                          </p>

                        </div>

                      </div>

                    </button>

                  )
                )

              )}

            </div>

          </div>


          {/* ========================================= */}
          {/* CHAT AREA */}
          {/* ========================================= */}

          {selectedStartup ? (

            <div className="flex-1 flex flex-col">


              {/* Header */}

              <div className="border-b border-border bg-card px-6 py-4 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="size-11 rounded-full bg-primary/10 flex items-center justify-center text-xl">
                    🚀
                  </div>

                  <div>

                    <h2 className="font-semibold">
                      {selectedStartup}
                    </h2>

                    <p className="text-sm text-muted-foreground">
                      {selectedStartupData?.industry ||
                        'Startup'}
                    </p>

                  </div>

                </div>


                <div className="flex items-center gap-2">

                  <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground">
                    <Phone className="size-5" />
                  </button>

                  <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground">
                    <Video className="size-5" />
                  </button>

                  <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground">
                    <Info className="size-5" />
                  </button>

                </div>

              </div>


              {/* Messages */}

              <div className="flex-1 overflow-y-auto p-6 space-y-4">

                {selectedMessages.length === 0 ? (

                  <div className="h-full flex items-center justify-center">

                    <div className="text-center">

                      <div className="text-5xl mb-3">
                        💬
                      </div>

                      <p className="text-muted-foreground">
                        Start the conversation with{' '}
                        {selectedStartup}.
                      </p>

                    </div>

                  </div>

                ) : (

                  selectedMessages.map(
                    (message, index) => {

                      const isOwn =
                        message.from_startup ===
                        myStartup?.startup_name

                      return (

                        <div
                          key={index}
                          className={`flex ${
                            isOwn
                              ? 'justify-end'
                              : 'justify-start'
                          }`}
                        >

                          <div
                            className={`max-w-md px-4 py-3 rounded-2xl ${
                              isOwn
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-secondary'
                            }`}
                          >

                            <p className="break-words">
                              {message.message}
                            </p>

                          </div>

                        </div>

                      )

                    }
                  )

                )}

              </div>


              {/* Input */}

              <div className="border-t border-border bg-card p-4">

                {showEmojiPicker && (

                  <div className="grid grid-cols-6 gap-2 p-3 mb-3 bg-secondary rounded-lg">

                    {EMOJIS.map((emoji) => (

                      <button
                        key={emoji}
                        onClick={() =>
                          handleEmojiSelect(emoji)
                        }
                        className="text-2xl hover:bg-border rounded p-1"
                      >
                        {emoji}
                      </button>

                    ))}

                  </div>

                )}


                <div className="flex items-center gap-2">

                  <button
                    onClick={() =>
                      setShowEmojiPicker(
                        !showEmojiPicker
                      )
                    }
                    className="p-2 hover:bg-secondary rounded-lg text-muted-foreground"
                  >
                    <Smile className="size-5" />
                  </button>

                  <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground">
                    <Paperclip className="size-5" />
                  </button>

                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) =>
                      setMessageInput(e.target.value)
                    }
                    onKeyDown={(e) => {

                      if (
                        e.key === 'Enter' &&
                        !e.shiftKey
                      ) {
                        e.preventDefault()
                        handleSendMessage()
                      }

                    }}
                    className="flex-1 px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />

                  <button
                    onClick={handleSendMessage}
                    disabled={
                      !messageInput.trim() ||
                      sending
                    }
                    className="p-3 bg-primary text-primary-foreground rounded-lg disabled:opacity-50"
                  >

                    <Send className="size-5" />

                  </button>

                </div>

              </div>

            </div>

          ) : (

            <div className="flex-1 flex items-center justify-center">

              <div className="text-center">

                <div className="text-6xl mb-4">
                  💬
                </div>

                <h2 className="text-xl font-semibold mb-2">
                  Your Messages
                </h2>

                <p className="text-muted-foreground">
                  Select a conversation to start messaging.
                </p>

              </div>

            </div>

          )}

        </div>

      </div>

    </AppLayout>

  )
}