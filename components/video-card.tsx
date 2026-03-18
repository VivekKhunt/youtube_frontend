"use client"

import Link from "next/link"
import type { Video } from "@/lib/dummy-data"
import { useState } from "react"
import { Heart, Share2, MoreVertical } from "lucide-react"

interface VideoCardProps {
  video: Video
}

export function VideoCard({ video }: VideoCardProps) {
  const [imageError, setImageError] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [showActions, setShowActions] = useState(false)

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
    return views.toString()
  }

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsLiked(!isLiked)
  }

  return (
    <Link href={`/watch/${video.id}`}>
      <div className="group cursor-pointer relative">
        <div className="relative bg-secondary rounded-xl overflow-hidden mb-3 aspect-video shadow-md hover:shadow-lg transition-all">
          {!imageError ? (
            <img
              src={video.thumbnail || "/placeholder.svg"}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <div className="text-4xl opacity-50">▶</div>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Duration */}
          <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded-md text-xs text-white font-semibold">
            {video.duration}
          </div>

          {/* Hover Actions */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 flex gap-1">
            <button
              onClick={handleLike}
              className={`p-2 rounded-full transition-colors ${
                isLiked ? "bg-accent/90" : "bg-black/60 hover:bg-black/80"
              }`}
            >
              <Heart size={16} fill={isLiked ? "currentColor" : "none"} className="text-white" />
            </button>
            <button className="p-2 rounded-full bg-black/60 hover:bg-black/80 transition-colors">
              <Share2 size={16} className="text-white" />
            </button>
            <button className="p-2 rounded-full bg-black/60 hover:bg-black/80 transition-colors" onClick={() => setShowActions(!showActions)}>
              <MoreVertical size={16} className="text-white" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="flex gap-3">
          <img
            src={video.owner.avatar || "/placeholder.svg"}
            alt={video.owner.name}
            className="w-9 h-9 rounded-full flex-shrink-0 border-2 border-border"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors">
              {video.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-1 hover:text-foreground transition-colors">
              {video.owner.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatViews(video.views)} views • {video.uploadedAt}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}
