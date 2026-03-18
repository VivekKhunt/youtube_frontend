import { getAppEnv } from "@/lib/env"
import { logger } from "@/lib/logger"

// Initialize environment validation on startup
getAppEnv()

logger.info("Application initialized", { env: process.env.NODE_ENV })

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}
