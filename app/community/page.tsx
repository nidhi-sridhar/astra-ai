'use client'

import { useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Button } from '@/components/ui/button'
import {
  Heart,
  MessageCircle,
  Share2,
  Search,
  Filter,
  ArrowDown,
  Zap,
  Briefcase,
  Users,
  Lightbulb,
  TrendingUp,
} from 'lucide-react'
import { communityPosts, postComments } from '@/lib/dummy-data'

export default function CommunityPage() {
  const [posts, setPosts] = useState(communityPosts)
  const [filteredPosts, setFilteredPosts] = useState(communityPosts)
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null)
  const [expandedPost, setExpandedPost] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filterOptions = [
    { value: 'all', label: 'All Posts', icon: '📰' },
    { value: 'funding', label: 'Funding', icon: '💰' },
    { value: 'hiring', label: 'Hiring', icon: '👥' },
    { value: 'launch', label: 'Product Launches', icon: '🚀' },
    { value: 'update', label: 'Updates', icon: '📢' },
    { value: 'collaboration', label: 'Collaboration', icon: '🤝' },
  ]

  const handleFilter = (filter: string) => {
    setSelectedFilter(filter)
    if (filter === 'all') {
      setFilteredPosts(posts)
    } else {
      setFilteredPosts(posts.filter((p) => p.type === filter))
    }
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (!query) {
      handleFilter(selectedFilter || 'all')
    } else {
      const filtered = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.content.toLowerCase().includes(query.toLowerCase())
      )
      setFilteredPosts(filtered)
    }
  }

  const toggleLike = (postId: string) => {
    setPosts(
      posts.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    )
    setFilteredPosts(
      filteredPosts.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    )
  }

  return (
    <AppLayout>
      <div className="h-full bg-background overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Community</h1>
            <p className="text-muted-foreground">
              Connect with founders, share updates, and discover collaboration opportunities
            </p>
          </div>

          {/* Create Post Button */}
          <div className="mb-6">
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 justify-start gap-3">
              <Zap className="size-5" />
              <span className="text-base">Share an update or opportunity</span>
            </Button>
          </div>

          {/* Search and Filter */}
          <div className="mb-6 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 size-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleFilter(option.value)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    selectedFilter === option.value || (!selectedFilter && option.value === 'all')
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-foreground hover:bg-border'
                  }`}
                >
                  <span className="mr-1">{option.icon}</span>
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Feed */}
          <div className="space-y-4">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-3">📭</div>
                <p className="text-muted-foreground">
                  {searchQuery ? 'No posts found matching your search' : 'No posts in this category yet'}
                </p>
              </div>
            ) : (
              filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
                >
                  {/* Post Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{post.avatar}</div>
                      <div>
                        <div className="font-semibold text-foreground">{post.author}</div>
                        <div className="text-sm text-muted-foreground">
                          {post.role} at {post.company}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">{post.timestamp}</div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {post.type === 'funding' && (
                        <>
                          💰 Funding
                        </>
                      )}
                      {post.type === 'hiring' && (
                        <>
                          👥 Hiring
                        </>
                      )}
                      {post.type === 'launch' && (
                        <>
                          🚀 Launch
                        </>
                      )}
                      {post.type === 'update' && (
                        <>
                          📢 Update
                        </>
                      )}
                      {post.type === 'collaboration' && (
                        <>
                          🤝 Collaboration
                        </>
                      )}
                    </span>
                  </div>

                  {/* Post Content */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-foreground mb-2">{post.title}</h3>
                    <p className="text-foreground/80 leading-relaxed">{post.content}</p>
                    {post.image && <div className="text-4xl mt-4">{post.image}</div>}
                  </div>

                  {/* Post Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex gap-6 text-sm text-muted-foreground">
                      <span>{post.likes} likes</span>
                      <span>{post.comments} comments</span>
                      <span>{post.shares} shares</span>
                    </div>
                  </div>

                  {/* Interaction Buttons */}
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${
                        post.liked
                          ? 'text-red-500 bg-red-500/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                      }`}
                    >
                      <Heart className="size-5" fill={post.liked ? 'currentColor' : 'none'} />
                      <span className="text-sm font-medium">Like</span>
                    </button>
                    <button
                      onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                    >
                      <MessageCircle className="size-5" />
                      <span className="text-sm font-medium">Comment</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                      <Share2 className="size-5" />
                      <span className="text-sm font-medium">Share</span>
                    </button>
                  </div>

                  {/* Comments Section */}
                  {expandedPost === post.id && (
                    <div className="mt-6 pt-6 border-t border-border space-y-4">
                      <h4 className="font-semibold text-foreground">Comments</h4>
                      {postComments.map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <div className="text-2xl flex-shrink-0">{comment.avatar}</div>
                          <div className="flex-1">
                            <div className="bg-secondary rounded-lg p-3">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-sm text-foreground">
                                  {comment.author}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {comment.role} at {comment.company}
                                </span>
                              </div>
                              <p className="text-sm text-foreground/80">{comment.content}</p>
                            </div>
                            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                              <span>{comment.likes} likes</span>
                              <button className="hover:text-foreground">Reply</button>
                              <span>{comment.timestamp}</span>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Comment Input */}
                      <div className="flex gap-3 mt-4">
                        <div className="text-2xl flex-shrink-0">👤</div>
                        <div className="flex-1">
                          <input
                            type="text"
                            placeholder="Write a comment..."
                            className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
