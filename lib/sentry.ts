import { getAppEnv } from "@/lib/env"
import { logger } from "@/lib/logger"

export function initSentry() {
  const env = getAppEnv()

  // Only initialize if Sentry DSN is provided
  if (!env.SENTRY_DSN) {
    logger.debug("Sentry monitoring disabled - no DSN configured")
    return {
      captureException: () => {},
      captureMessage: () => {},
      setUser: () => {},
      setContext: () => {},
    }
  }

  logger.info("Initializing Sentry monitoring", {
    dsn: env.SENTRY_DSN.substring(0, 20) + "...",
  })

  return {
    captureException: (error: Error, context?: Record<string, unknown>) => {
      logger.error("Sentry exception captured", { error: error.message, ...context })
      // In production with real Sentry, this would send to sentry.io
      if (process.env.NODE_ENV === "production") {
        // Real Sentry integration would happen here
        console.error("[Sentry]", error)
      }
    },
    captureMessage: (message: string, level: "fatal" | "error" | "warning" | "info" = "info") => {
      logger.info(`Sentry message captured: ${message}`, { level })
    },
    setUser: (userId: string, email?: string) => {
      logger.debug("Sentry user context set", { userId, email })
    },
    setContext: (name: string, context: Record<string, unknown>) => {
      logger.debug(`Sentry context set: ${name}`, context)
    },
  }
}

// Create singleton instance
let sentry: ReturnType<typeof initSentry> | null = null

export function getSentry() {
  if (!sentry) {
    sentry = initSentry()
  }
  return sentry
}

// Error boundary utilities
export function reportError(error: unknown, context?: Record<string, unknown>) {
  const sentryClient = getSentry()

  if (error instanceof Error) {
    sentryClient.captureException(error, context)
  } else {
    sentryClient.captureMessage(String(error), "error")
  }

  logger.error("Error reported", {
    message: error instanceof Error ? error.message : String(error),
    ...context,
  })
}
