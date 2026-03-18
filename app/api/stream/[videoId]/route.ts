// Mock streaming endpoint that returns video metadata and streaming URLs
// In production, this would integrate with real HLS/DASH streaming services

export async function GET(request: Request, { params }: { params: { videoId: string } }) {
  const { videoId } = params

  // Mock HLS playlist response
  const hlsPlaylist = `#EXTM3U
#EXT-X-VERSION:3
#EXT-X-TARGETDURATION:10
#EXTINF:9.9,
https://example.com/segment-0.ts
#EXTINF:9.9,
https://example.com/segment-1.ts
#EXTINF:9.9,
https://example.com/segment-2.ts
#EXT-X-ENDLIST`

  // Mock quality metadata
  const qualityMetadata = {
    videoId,
    available_qualities: [
      {
        quality: "1080p",
        bitrate: "5000k",
        resolution: "1920x1080",
        url: "https://example.com/stream-1080p.m3u8",
      },
      {
        quality: "720p",
        bitrate: "2500k",
        resolution: "1280x720",
        url: "https://example.com/stream-720p.m3u8",
      },
      {
        quality: "480p",
        bitrate: "1000k",
        resolution: "854x480",
        url: "https://example.com/stream-480p.m3u8",
      },
    ],
    default_quality: "720p",
  }

  return Response.json(qualityMetadata, {
    headers: {
      "Cache-Control": "public, max-age=3600",
      "Content-Type": "application/json",
    },
  })
}
