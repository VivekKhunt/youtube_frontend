import Link from "next/link"
import { Play, Zap, Users, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-4 md:px-8 py-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">▶</span>
          </div>
          <span className="font-bold text-xl text-foreground">StreamPoint</span>
        </div>
        <div className="flex gap-3">
          <Link href="/auth/login">
            <Button variant="ghost" className="text-foreground hover:bg-secondary">
              Sign In
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Sign Up</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          Watch Unlimited <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">Content</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Discover thousands of videos, creators, and live streams. Create your channel, share your content, and build
          your community on StreamPoint.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="/auth/register">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-lg gap-2 h-auto">
              <Play size={20} fill="currentColor" />
              Get Started Free
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="border-border hover:bg-secondary text-lg px-8 py-6 rounded-lg h-auto">
              Watch Demo
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6 hover:border-primary transition-colors">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap size={24} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Lightning Fast</h3>
            <p className="text-muted-foreground text-sm">
              Stream high-quality videos with minimal buffering. Optimized for all connection speeds.
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6 hover:border-primary transition-colors">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users size={24} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Build Community</h3>
            <p className="text-muted-foreground text-sm">
              Connect with creators and viewers. Upload your own content and grow your audience.
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6 hover:border-primary transition-colors">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield size={24} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Secure & Private</h3>
            <p className="text-muted-foreground text-sm">
              Your content and data are protected. Enterprise-grade security for your peace of mind.
            </p>
          </div>
        </div>
      </div>

      {/* Content Preview */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <h2 className="text-3xl font-bold text-foreground mb-8 text-center">What You Can Do</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold">✓</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Browse Unlimited Videos</h4>
                <p className="text-muted-foreground text-sm">Explore millions of videos across all categories</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold">✓</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Create Your Channel</h4>
                <p className="text-muted-foreground text-sm">Upload and monetize your content easily</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold">✓</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Connect with Creators</h4>
                <p className="text-muted-foreground text-sm">Follow, comment, and share your favorites</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-bold">✓</span>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Advanced Analytics</h4>
                <p className="text-muted-foreground text-sm">Track views, engagement, and growth metrics</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative w-full aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl border border-border overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/30 transition-colors">
                  <Play size={32} className="text-primary ml-1" fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border-y border-border/50 py-16">
        <div className="max-w-2xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8">Join thousands of creators and viewers on StreamHub today.</p>
          <Link href="/auth/register">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-lg">
              Create Account Now
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Features</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Streaming
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Creator Tools
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Analytics
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Social</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Discord
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 StreamHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
