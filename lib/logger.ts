type LogLevel = "debug" | "info" | "warn" | "error"

const LogLevelMap: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
}

class Logger {
  private minLevel: number

  constructor(minLevel: LogLevel = "info") {
    this.minLevel = LogLevelMap[minLevel]
  }

  private log(level: LogLevel, message: string, meta?: Record<string, unknown>) {
    if (LogLevelMap[level] < this.minLevel) return

    const timestamp = new Date().toISOString()
    const levelStr = level.toUpperCase().padEnd(5)

    if (process.env.NODE_ENV === "production") {
      // JSON format for production (machine readable)
      console.log(
        JSON.stringify({
          timestamp,
          level,
          message,
          ...(meta && { meta }),
        }),
      )
    } else {
      // Pretty format for development
      console.log(`[${timestamp}] ${levelStr} ${message}`, meta ? meta : "")
    }
  }

  debug(message: string, meta?: Record<string, unknown>) {
    this.log("debug", message, meta)
  }

  info(message: string, meta?: Record<string, unknown>) {
    this.log("info", message, meta)
  }

  warn(message: string, meta?: Record<string, unknown>) {
    this.log("warn", message, meta)
  }

  error(message: string, meta?: Record<string, unknown>) {
    this.log("error", message, meta)
  }
}

export const logger = new Logger(process.env.NODE_ENV === "production" ? "info" : "debug")
