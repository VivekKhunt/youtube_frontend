import { z } from "zod"

const envSchema = z.object({
  // Node environment
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

  // Application URLs
  NEXT_PUBLIC_APP_NAME: z.string().default("StreamPoint"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),

  // Analytics (optional)
  NEXT_PUBLIC_ANALYTICS_ID: z.string().optional(),

  // Sentry monitoring (optional)
  SENTRY_DSN: z.string().url().optional(),
  SENTRY_AUTH_TOKEN: z.string().optional(),
  SENTRY_ORG: z.string().optional(),
  SENTRY_PROJECT: z.string().optional(),

  // Feature flags
  NEXT_PUBLIC_ENABLE_ANALYTICS: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .default("false"),
  NEXT_PUBLIC_ENABLE_MONITORING: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .default("false"),
})

export type Env = z.infer<typeof envSchema>

export function getEnv(): Env {
  try {
    return envSchema.parse(process.env)
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.errors
        .filter((e) => e.code === "invalid_type")
        .map((e) => e.path.join("."))
        .join(", ")

      console.error("Environment validation failed:")
      error.errors.forEach((err) => {
        console.error(`  - ${err.path.join(".")}: ${err.message}`)
      })

      // Don't throw in development, just warn
      if (process.env.NODE_ENV === "development") {
        console.warn("⚠️ Using default values for missing environment variables")
        return envSchema.parse({})
      }

      throw new Error(`Invalid environment variables: ${missingVars}`)
    }
    throw error
  }
}

// Create memoized env object
let env: Env | null = null

export function initializeEnv(): Env {
  if (!env) {
    env = getEnv()
  }
  return env
}

export function getAppEnv(): Env {
  if (!env) {
    env = getEnv()
  }
  return env
}
