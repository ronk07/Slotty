import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Calendar,
  DollarSign,
  Zap,
  Users,
  BarChart3,
  Clock
} from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-[#A68968] to-[#E8DCC8] bg-clip-text text-transparent">
            Slottie
          </div>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-foreground">Login</Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2d2520] via-[#1a1612] to-[#0f0d0b]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#8B7355_0%,_transparent_50%)] opacity-20" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
            Fill Your Empty Slots
            <span className="block mt-2 bg-gradient-to-r from-[#A68968] to-[#E8DCC8] bg-clip-text text-transparent">
              Instantly
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-muted-foreground">
            Turn last-minute cancellations into revenue with dynamic pricing and automated outreach to nearby customers.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                Start Free Trial
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-accent/50 text-accent hover:bg-accent/10">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-[#8B7355] to-[#6B5444] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Calendar className="text-[#F5EFE7]" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">1. Connect Calendar</h3>
              <p className="text-muted-foreground">
                Link your scheduling system (Acuity, MindBody, Square) in minutes.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-[#A68968] to-[#8B7355] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Zap className="text-[#F5EFE7]" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">2. Auto-Detect Cancellations</h3>
              <p className="text-muted-foreground">
                When a slot opens, our system instantly creates optimized offers.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-[#8B7355] to-[#6B5444] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users className="text-[#F5EFE7]" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">3. Fill Slots Automatically</h3>
              <p className="text-muted-foreground">
                SMS & email nearby customers with personalized discount offers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Powerful Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition">
              <DollarSign className="text-[#A68968] mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Dynamic Pricing</h3>
              <p className="text-muted-foreground">
                AI-powered discounts that maximize both bookings and revenue.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition">
              <Clock className="text-[#D4A574] mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Real-Time Automation</h3>
              <p className="text-muted-foreground">
                Instant notifications sent the moment a slot becomes available.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition">
              <BarChart3 className="text-[#A68968] mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Analytics Dashboard</h3>
              <p className="text-muted-foreground">
                Track recovered revenue, fill rates, and conversion metrics.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition">
              <Users className="text-[#D4A574] mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Smart Targeting</h3>
              <p className="text-muted-foreground">
                Reach nearby customers and waitlist members automatically.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition">
              <Zap className="text-[#A68968] mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Multi-Channel Outreach</h3>
              <p className="text-muted-foreground">
                SMS, email, and push notifications to maximize reach.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition">
              <Calendar className="text-[#D4A574] mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">Easy Integrations</h3>
              <p className="text-muted-foreground">
                Works with your existing scheduling and CRM tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-2 text-card-foreground">Starter</h3>
              <div className="text-4xl font-bold mb-4 text-foreground">$49<span className="text-lg text-muted-foreground">/mo</span></div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">Core dynamic slot filler</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">SMS & email automation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">Single location</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">Basic analytics</span>
                </li>
              </ul>
              <Button className="w-full bg-primary hover:bg-primary/90">Start Free Trial</Button>
            </div>

            <div className="bg-gradient-to-br from-[#3d3228] to-[#2d2520] border-2 border-[#A68968] rounded-lg p-8 hover:shadow-xl transition relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#A68968] to-[#8B7355] text-[#F5EFE7] px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                Popular
              </div>
              <h3 className="text-2xl font-bold mb-2 text-foreground">Pro</h3>
              <div className="text-4xl font-bold mb-4 text-foreground">$79<span className="text-lg text-muted-foreground">/mo</span></div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">Everything in Starter</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">Multi-location support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">Advanced analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">CRM integrations</span>
                </li>
              </ul>
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Start Free Trial</Button>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-2 text-card-foreground">Commission</h3>
              <div className="text-4xl font-bold mb-4 text-foreground">5-10%<span className="text-lg text-muted-foreground">/slot</span></div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">Pay per filled slot</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">No monthly fees</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">All Pro features</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#7A9D7E] mr-2">✓</span>
                  <span className="text-muted-foreground">Custom terms</span>
                </li>
              </ul>
              <Button className="w-full" variant="outline">Contact Sales</Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3d3228] via-[#2d2520] to-[#1a1612]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_#8B7355_0%,_transparent_50%)] opacity-20" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Ready to Fill Your Empty Slots?</h2>
          <p className="text-xl mb-8 text-muted-foreground">
            Start recovering revenue from cancellations today. No credit card required.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-lg">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 bg-card/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-[#A68968] to-[#E8DCC8] bg-clip-text text-transparent mb-4">
                Slottie
              </div>
              <p className="text-muted-foreground">
                Fill empty appointment slots with dynamic pricing and automation.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="#features" className="hover:text-accent transition">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-accent transition">Pricing</Link></li>
                <li><Link href="#integrations" className="hover:text-accent transition">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="#about" className="hover:text-accent transition">About</Link></li>
                <li><Link href="#blog" className="hover:text-accent transition">Blog</Link></li>
                <li><Link href="#contact" className="hover:text-accent transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="#privacy" className="hover:text-accent transition">Privacy</Link></li>
                <li><Link href="#terms" className="hover:text-accent transition">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/40 mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 Slottie. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
