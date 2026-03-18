"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { TopNav } from "@/components/top-nav"
import { BottomNav } from "@/components/bottom-nav"
import { HLSVideoPlayer } from "@/components/hls-video-player"
import { CommentsSection } from "@/components/comments-section"
import { VideoGrid } from "@/components/video-grid"
import { DUMMY_VIDEOS, DUMMY_COMMENTS } from "@/lib/dummy-data"
import { Button } from "@/components/ui/button"
import { ThumbsUp, ThumbsDown, Share2, Flag, Plus } from "lucide-react"

export default function WatchPage({ params }: { params: { id: string } }) {
  const video = DUMMY_VIDEOS.find((v) => v.id === params.id)
  const [isLiked, setIsLiked] = useState(false)
  const [isDisliked, setIsDisliked] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)

  if (!video) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <TopNav />
          <div className="flex-1 flex items-center justify-center pb-20 md:pb-0">
            <p className="text-foreground">Video not found</p>
          </div>
        </div>
        <BottomNav />
      </div>
    )
  }

  const relatedVideos = DUMMY_VIDEOS.filter((v) => v.category === video.category && v.id !== video.id)

  const handleVideoProgress = (time: number) => {
    console.log("[v0] Video progress:", time)
  }

  const handleVideoEnded = () => {
    console.log("[v0] Video ended")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />
        <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
          <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
            <HLSVideoPlayer video={video} onTimeUpdate={handleVideoProgress} onEnded={handleVideoEnded} />

            {/* Video Info */}
            <div className="space-y-4">
              <h1 className="text-xl md:text-3xl font-bold text-foreground">{video.title}</h1>

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={video.owner.avatar || "/placeholder.svg"}
                    alt={video.owner.name}
                    className="w-12 h-12 rounded-full flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{video.owner.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {video.owner.subscribers.toLocaleString()} subscribers
                    </p>
                  </div>
                  <Button
                    onClick={() => setIsSubscribed(!isSubscribed)}
                    className={isSubscribed ? "bg-secondary text-foreground flex-shrink-0" : "flex-shrink-0"}
                    size="sm"
                  >
                    {isSubscribed ? "Subscribed" : "Subscribe"}
                  </Button>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 flex-wrap justify-start">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsLiked(!isLiked)}
                    className={isLiked ? "text-accent" : ""}
                  >
                    <ThumbsUp size={18} />
                    <span className="ml-1 hidden sm:inline">Like</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsDisliked(!isDisliked)}
                    className={isDisliked ? "text-accent" : ""}
                  >
                    <ThumbsDown size={18} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 size={18} />
                    <span className="ml-1 hidden sm:inline">Share</span>
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Plus size={18} />
                    <span className="ml-1 hidden sm:inline">Save</span>
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Flag size={18} />
                  </Button>
                </div>
              </div>

              {/* Video Stats */}
              <div className="bg-secondary rounded-lg p-4">
                <p className="text-sm text-muted-foreground">
                  {video.views.toLocaleString()} views • {video.uploadedAt}
                </p>
                <p className="text-foreground mt-2 text-sm">{video.description}</p>
              </div>
            </div>

            {/* Comments Section */}
            <CommentsSection comments={DUMMY_COMMENTS} videoTitle={video.title} />

            {/* Related Videos */}
            <div className="mt-6 md:mt-8">
              <h2 className="text-lg md:text-2xl font-bold text-foreground mb-4 md:mb-6">Related Videos</h2>
              <VideoGrid videos={relatedVideos} />
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
