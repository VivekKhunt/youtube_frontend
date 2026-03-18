"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { TopNav } from "@/components/top-nav"
import { VideoGrid } from "@/components/video-grid"
import { DUMMY_VIDEOS } from "@/lib/dummy-data"
import { Button } from "@/components/ui/button"
import { ThumbsUp, Share2, MoreVertical } from "lucide-react"
import { useState } from "react"

export default function VideoPlayerPage() {
  const params = useParams()
  const videoId = params.videoId as string
  const video = DUMMY_VIDEOS.find((v) => v.id === videoId)
  const [liked, setLiked] = useState(false)

  if (!video) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopNav />
          <div className="flex-1 flex items-center justify-center">
            <p className="text-muted-foreground">Video not found</p>
          </div>
        </div>
      </div>
    )
  }

  const relatedVideos = DUMMY_VIDEOS.filter((v) => v.id !== video.id && v.category === video.category).slice(0, 8)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
            <div className="lg:col-span-2 space-y-4">
              {/* Video Player */}
              <div className="bg-black rounded-lg overflow-hidden aspect-video flex items-center justify-center">
                <video src={video.src} controls className="w-full h-full" controlsList="nodownload" />
              </div>

              {/* Video Info */}
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-3">{video.title}</h1>

                <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                  <div className="flex items-center gap-4">
                    <img
                      src={video.owner.avatar || "/placeholder.svg"}
                      alt={video.owner.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold text-foreground">{video.owner.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {video.owner.subscribers.toLocaleString()} subscribers
                      </p>
                    </div>
                    <Button className="ml-4">Subscribe</Button>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setLiked(!liked)}
                      className={liked ? "bg-primary" : ""}
                    >
                      <ThumbsUp size={18} />
                      {liked ? "✓" : ""}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 size={18} />
                    </Button>
                    <Button variant="outline" size="sm">
                      <MoreVertical size={18} />
                    </Button>
                  </div>
                </div>

                <div className="bg-secondary p-4 rounded-lg">
                  <p className="text-foreground font-semibold mb-2">
                    {video.views.toLocaleString()} views • {video.uploadedAt}
                  </p>
                  <p className="text-foreground text-sm leading-relaxed">{video.description}</p>
                </div>
              </div>
            </div>

            {/* Next Up */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Up Next</h3>
              <div className="space-y-3">
                {relatedVideos.slice(0, 4).map((v) => (
                  <Link key={v.id} href={`/watch/${v.id}`}>
                    <div className="flex gap-3 group cursor-pointer">
                      <div className="relative bg-secondary rounded overflow-hidden w-32 h-20 flex-shrink-0">
                        <img
                          src={v.thumbnail || "/placeholder.svg"}
                          alt={v.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute bottom-1 right-1 bg-black/80 px-1.5 py-0.5 rounded text-xs text-white font-semibold">
                          {v.duration}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-foreground text-sm line-clamp-2 group-hover:text-primary">
                          {v.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{v.owner.name}</p>
                        <p className="text-xs text-muted-foreground">{v.views.toLocaleString()} views</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Related Videos */}
          <div className="px-6 pb-6">
            <h2 className="text-xl font-bold text-foreground mb-4">More from {video.owner.name}</h2>
            <VideoGrid videos={relatedVideos} />
          </div>
        </div>
      </div>
    </div>
  )
}
