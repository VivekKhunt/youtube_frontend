# StreamPoint - Production-Ready Video Streaming Platform

A modern, full-featured video streaming platform built with Next.js 16, featuring a Netflix/YouTube-inspired design with dark mode, HLS video player support, real-time comments, creator studio, and comprehensive monitoring.

## Features

- **Video Player**: HLS-ready streaming with quality selection (1080p, 720p, 480p, auto)
- **User Features**: Watchlist, continue watching, personalized recommendations, account settings
- **Creator Tools**: Creator studio with analytics, upload management, and channel settings
- **Comments System**: Real-time comment threads with sorting and engagement tracking
- **Responsive Design**: Mobile-first, works seamlessly across all devices
- **Dark Mode**: Optimized dark theme with purple accent colors
- **Performance**: React Compiler enabled, optimized Next.js 16 build
- **Monitoring**: Sentry integration for error tracking and performance monitoring
- **Environment Validation**: Zod-based validation with feature flags

## Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

## Getting Started

### Local Development

1. Clone the repository:
   \`\`\`bash
   git clone https://github.com/yourusername/streampoint.git
   cd streampoint
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   pnpm install
   \`\`\`

3. Create environment file:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

4. Start development server:
   \`\`\`bash
   pnpm dev
   \`\`\`

   Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

\`\`\`bash
pnpm build
pnpm start
\`\`\`

### Run with Docker

1. Build the Docker image:
   \`\`\`bash
   docker build -t streamhub:latest .
   \`\`\`

2. Run the container:
   \`\`\`bash
   docker run -p 3000:3000 \
     -e NEXT_PUBLIC_APP_URL=https://yourdomain.com \
     streamhub:latest
   \`\`\`

## Project Structure

\`\`\`
streamhub/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── watch/[id]/        # Video watch page
│   ├── watchlist/         # User watchlist
│   ├── account/           # Account settings
│   ├── creator-studio/    # Creator analytics
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── video-player.tsx  # Basic player
│   ├── hls-video-player.tsx # HLS streaming player
│   └── ...
├── lib/                   # Utility functions
│   ├── env.ts           # Environment validation
│   ├── logger.ts        # Application logger
│   ├── sentry.ts        # Error tracking
│   └── dummy-data.ts    # Mock data
├── public/               # Static assets
├── .github/workflows/   # CI/CD pipelines
└── README.md            # This file
\`\`\`

## Configuration

### Environment Variables

See `.env.example` for all available environment variables. Key variables:

- `NEXT_PUBLIC_APP_URL`: Application URL (required)
- `SENTRY_DSN`: Sentry error tracking (optional)
- `NEXT_PUBLIC_ENABLE_MONITORING`: Enable monitoring features (default: false)

### Feature Flags

Control features with environment variables:
- `NEXT_PUBLIC_ENABLE_ANALYTICS`: Enable analytics tracking
- `NEXT_PUBLIC_ENABLE_MONITORING`: Enable error monitoring

## Development

### Scripts

\`\`\`bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm type-check   # Run TypeScript type checking
pnpm format       # Format code with Prettier
\`\`\`

### Code Quality

- ESLint for code linting
- TypeScript for type safety
- Prettier for code formatting
- Error boundaries for error handling

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables
4. Deploy automatically on push to main branch

### Docker

1. Build image: `docker build -t streamhub .`
2. Push to registry (Docker Hub, ECR, etc.)
3. Deploy to hosting platform (AWS ECS, Google Cloud Run, etc.)

### Manual Deployment

1. Run `pnpm build`
2. Copy `.next`, `public`, `node_modules` to server
3. Run `pnpm start`

## CI/CD Pipelines

### GitHub Actions Workflows

- **CI Pipeline** (`.github/workflows/ci.yml`): Runs on every push/PR
  - Type checking with TypeScript
  - Linting with ESLint
  - Build verification
  - Docker image build
  - Security scanning with Trivy

- **Deploy Pipeline** (`.github/workflows/deploy.yml`): Deploys to production on merge to main
  - Vercel deployment
  - Deployment notifications

- **Release Pipeline** (`.github/workflows/release.yml`): Creates releases on version tags
  - Automatic changelog generation
  - GitHub release creation

## Monitoring & Error Tracking

### Sentry Integration

To enable error tracking:

1. Create Sentry project at [sentry.io](https://sentry.io)
2. Add `SENTRY_DSN` to environment variables
3. Set `NEXT_PUBLIC_ENABLE_MONITORING=true`

Errors are automatically captured and reported to Sentry.

### Logging

Application logging is configured with environment-aware formatting:
- Development: Pretty-printed logs
- Production: JSON formatted logs

## Performance Optimization

- React Compiler enabled for automatic optimization
- Next.js 16 with Turbopack bundler
- Image optimization configured
- Security headers enabled
- Production build optimizations

## Security

- Security headers (X-Frame-Options, X-Content-Type-Options, X-XSS-Protection)
- Row-level security ready for database integration
- Environment variable validation with Zod
- Error boundary for graceful error handling
- Non-root Docker container execution

## Database Integration (Future)

This application is ready for database integration:
- Environment validation for database URLs
- API routes for CRUD operations
- TypeScript interfaces for type safety

Recommended databases:
- Supabase (PostgreSQL with Auth)
- Neon (Serverless PostgreSQL)
- Firebase (Real-time)

## Recommended Next Steps

1. **Database**: Integrate Supabase or Neon for persistent data storage
2. **Authentication**: Add NextAuth.js or Supabase Auth
3. **Real-time**: Implement WebSocket for live comments and notifications
4. **CDN**: Configure CDN for video delivery (Cloudflare, AWS CloudFront)
5. **Analytics**: Integrate Posthog or Mixpanel for user analytics
6. **Search**: Add Elasticsearch or Algolia for video search
7. **Payments**: Integrate Stripe for premium features
8. **Testing**: Add Jest and Playwright for automated testing

## Troubleshooting

### Build fails with TypeScript errors
\`\`\`bash
pnpm type-check
\`\`\`
Check TypeScript errors and fix them before building.

### Port 3000 already in use
\`\`\`bash
pnpm dev -- -p 3001
\`\`\`
Or kill the process using port 3000.

### Docker build fails
Ensure `.dockerignore` exists and Node.js >= 18 is specified.

## Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- GitHub Issues: [github.com/yourusername/streamhub/issues](https://github.com/yourusername/streamhub/issues)
- Email: support@streamhub.example.com
- Documentation: [docs.streamhub.example.com](https://docs.streamhub.example.com)

## Acknowledgments

- Built with [Next.js 16](https://nextjs.org)
- UI Components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide React](https://lucide.dev)
- Styling with [Tailwind CSS v4](https://tailwindcss.com)
