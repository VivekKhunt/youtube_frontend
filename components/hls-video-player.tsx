"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX, Maximize, SkipForward, SkipBack, Settings } from "lucide-react"
import type { Video } from "@/lib/dummy-data"

interface HLSVideoPlayerProps {
  video: Video
  onTimeUpdate?: (time: number) => void
  onEnded?: () => void
}

export function HLSVideoPlayer({ video, onTimeUpdate, onEnded }: HLSVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [quality, setQuality] = useState<"auto" | "1080p" | "720p" | "480p">("auto")
  const [isBuffering, setIsBuffering] = useState(false)
  const [showQualityMenu, setShowQualityMenu] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Initialize HLS.js for streaming
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // For demo purposes, use native HTML5 video player
    // In production, integrate hls.js for HLS/DASH streaming
    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleLoadStart = () => setIsBuffering(true)
    const handleCanPlay = () => setIsBuffering(false)

    video.addEventListener("play", handlePlay)
    video.addEventListener("pause", handlePause)
    video.addEventListener("loadstart", handleLoadStart)
    video.addEventListener("canplay", handleCanPlay)

    return () => {
      video.removeEventListener("play", handlePlay)
      video.removeEventListener("pause", handlePause)
      video.removeEventListener("loadstart", handleLoadStart)
      video.removeEventListener("canplay", handleCanPlay)
    }
  }, [])

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const newTime = videoRef.current.currentTime
      setCurrentTime(newTime)
      onTimeUpdate?.(newTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
    }
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const progressBar = e.currentTarget
    const rect = progressBar.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    const newTime = percent * duration
    if (videoRef.current) {
      videoRef.current.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number.parseFloat(e.target.value)
    setVolume(newVolume)
    if (videoRef.current) {
      videoRef.current.volume = newVolume
      if (newVolume > 0) {
        videoRef.current.muted = false
        setIsMuted(false)
      }
    }
  }

  const skipSeconds = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime + seconds)
    }
  }

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00"
    const hours = Math.floor(time / 3600)
    const minutes = Math.floor((time % 3600) / 60)
    const seconds = Math.floor(time % 60)

    if (hours > 0) {
      return `${hours}:${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
    }
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
  }

  const progressPercent = (currentTime / duration) * 100 || 0

  const toggleFullscreen = () => {
    if (videoRef.current?.parentElement) {
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        videoRef.current.parentElement.requestFullscreen().catch(() => {
          // Fallback for browsers that don't support fullscreen
          console.log("[v0] Fullscreen not supported")
        })
      }
    }
  }

  return (
    <div className="w-full bg-black rounded-lg overflow-hidden group">
      <div className="relative w-full aspect-video bg-black">
        {/* Buffering indicator */}
        {isBuffering && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-30">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        <video
          ref={videoRef}
          src={video.src}
          className="w-full h-full"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => {
            setIsPlaying(false)
            onEnded?.()
          }}
          crossOrigin="anonymous"
        />

        {/* Play Button Overlay */}
        {!isPlaying && !isBuffering && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity z-20"
          >
            <Play size={64} className="text-white fill-white ml-2" />
          </button>
        )}

        {/* Video Controls Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex flex-col items-end justify-end opacity-0 group-hover:opacity-100 transition-opacity">
          {/* Progress Bar */}
          <div
            onClick={handleProgressClick}
            className="absolute bottom-12 left-0 right-0 h-1 bg-white/30 hover:h-2 transition-all cursor-pointer group/progress"
          >
            <div className="h-full bg-accent" style={{ width: `${progressPercent}%` }} />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-accent rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity"
              style={{ left: `${progressPercent}%`, transform: "translate(-50%, -50%)" }}
            />
          </div>

          {/* Control Bar */}
          <div className="w-full bg-gradient-to-t from-black via-black/70 to-transparent p-4 space-y-3">
            {/* Time Display */}
            <div className="text-white text-xs">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <button onClick={togglePlay} className="text-white hover:text-accent transition-colors flex-shrink-0">
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>

              <button
                onClick={() => skipSeconds(-10)}
                className="text-white hover:text-accent transition-colors flex-shrink-0"
              >
                <SkipBack size={20} />
              </button>

              <button
                onClick={() => skipSeconds(10)}
                className="text-white hover:text-accent transition-colors flex-shrink-0"
              >
                <SkipForward size={20} />
              </button>

              {/* Volume Controls */}
              <div className="flex items-center gap-2">
                <button onClick={toggleMute} className="text-white hover:text-accent transition-colors flex-shrink-0">
                  {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1 bg-white/30 rounded cursor-pointer appearance-none"
                />
              </div>

              <div className="flex-1" />

              {/* Quality Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowQualityMenu(!showQualityMenu)}
                  className="text-white hover:text-accent transition-colors flex-shrink-0"
                >
                  <Settings size={20} />
                </button>
                {showQualityMenu && (
                  <div className="absolute bottom-8 right-0 bg-black/90 rounded-lg overflow-hidden border border-white/20 z-50">
                    {(["auto", "1080p", "720p", "480p"] as const).map((q) => (
                      <button
                        key={q}
                        onClick={() => {
                          setQuality(q)
                          setShowQualityMenu(false)
                        }}
                        className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                          quality === q ? "bg-accent text-black" : "text-white hover:bg-white/10"
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={toggleFullscreen}
                className="text-white hover:text-accent transition-colors flex-shrink-0"
              >
                <Maximize size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
