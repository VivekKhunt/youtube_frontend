import { getAppEnv } from "@/lib/env"
import { logger } from "@/lib/logger"
import { getSentry } from "@/lib/sentry"

export function initializeMonitoring() {
  const env = getAppEnv()

  if (!env.NEXT_PUBLIC_ENABLE_MONITORING) {
    logger.debug("Monitoring disabled")
    return
  }

  logger.info("Initializing application monitoring")

  // Track Core Web Vitals
  if (typeof window !== "undefined") {
    // Page visibility tracking
    document.addEventListener("visibilitychange", () => {
      const state = document.visibilityState
      logger.debug("Page visibility changed", { state })
    })

    // Unhandled promise rejections
    window.addEventListener("unhandledrejection", (event) => {
      logger.error("Unhandled promise rejection", {
        reason: event.reason?.message || String(event.reason),
      })
      getSentry().captureException(event.reason)
    })

    // Global errors
    window.addEventListener("error", (event) => {
      logger.error("Global error caught", {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
      })
      getSentry().captureException(event.error)
    })
  }

  logger.info("Application monitoring initialized successfully")
}

// Track custom events
export function trackEvent(name: string, properties?: Record<string, unknown>) {
  logger.debug("Event tracked", { event: name, ...properties })

  // In production, would send to analytics service
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", name, properties || {})
  }
}

// Track performance metrics
export function trackMetric(name: string, value: number, unit?: string) {
  logger.debug("Metric tracked", { metric: name, value, unit })
}
