# Multi-stage build for optimized production image
FROM node:18-alpine AS base

WORKDIR /app

RUN npm install -g pnpm

# ============================================================
# Dependencies stage - install and prune dependencies
# ============================================================
FROM base AS dependencies

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

# ============================================================
# Builder stage - compile Next.js application
# ============================================================
FROM base AS builder

COPY package.json pnpm-lock.yaml ./
COPY --from=dependencies /app/node_modules ./node_modules

COPY . .

RUN pnpm build

# ============================================================
# Runtime stage - final production image
# ============================================================
FROM base AS runtime

ENV NODE_ENV=production

RUN apk add --no-cache dumb-init

COPY package.json pnpm-lock.yaml ./

# Copy only production dependencies
RUN pnpm install --frozen-lockfile --production

# Copy built application from builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

ENTRYPOINT ["dumb-init", "--"]

CMD ["node_modules/.bin/next", "start"]
