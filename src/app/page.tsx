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
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Slottie
          </div>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Fill Your Empty Slots Instantly
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Turn last-minute cancellations into revenue with dynamic pricing and automated outreach to nearby customers.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                Start Free Trial
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Connect Calendar</h3>
              <p className="text-gray-600">
                Link your scheduling system (Acuity, MindBody, Square) in minutes.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Auto-Detect Cancellations</h3>
              <p className="text-gray-600">
                When a slot opens, our system instantly creates optimized offers.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Fill Slots Automatically</h3>
              <p className="text-gray-600">
                SMS & email nearby customers with personalized discount offers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Powerful Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <DollarSign className="text-purple-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Dynamic Pricing</h3>
              <p className="text-gray-600">
                AI-powered discounts that maximize both bookings and revenue.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Clock className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Real-Time Automation</h3>
              <p className="text-gray-600">
                Instant notifications sent the moment a slot becomes available.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <BarChart3 className="text-purple-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Analytics Dashboard</h3>
              <p className="text-gray-600">
                Track recovered revenue, fill rates, and conversion metrics.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Users className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Smart Targeting</h3>
              <p className="text-gray-600">
                Reach nearby customers and waitlist members automatically.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Zap className="text-purple-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Multi-Channel Outreach</h3>
              <p className="text-gray-600">
                SMS, email, and push notifications to maximize reach.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Calendar className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">Easy Integrations</h3>
              <p className="text-gray-600">
                Works with your existing scheduling and CRM tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="border rounded-lg p-8 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <div className="text-4xl font-bold mb-4">$49<span className="text-lg text-gray-600">/mo</span></div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Core dynamic slot filler
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  SMS & email automation
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Single location
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Basic analytics
                </li>
              </ul>
              <Button className="w-full">Start Free Trial</Button>
            </div>

            <div className="border-2 border-purple-600 rounded-lg p-8 hover:shadow-lg transition relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm">
                Popular
              </div>
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-4">$79<span className="text-lg text-gray-600">/mo</span></div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Everything in Starter
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Multi-location support
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Advanced analytics
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  CRM integrations
                </li>
              </ul>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">Start Free Trial</Button>
            </div>

            <div className="border rounded-lg p-8 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-2">Commission</h3>
              <div className="text-4xl font-bold mb-4">5-10%<span className="text-lg text-gray-600">/slot</span></div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Pay per filled slot
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  No monthly fees
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  All Pro features
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Custom terms
                </li>
              </ul>
              <Button className="w-full" variant="outline">Contact Sales</Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Fill Your Empty Slots?</h2>
          <p className="text-xl mb-8 opacity-90">
            Start recovering revenue from cancellations today. No credit card required.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
                Slottie
              </div>
              <p className="text-gray-600">
                Fill empty appointment slots with dynamic pricing and automation.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600">
                <li><Link href="#features">Features</Link></li>
                <li><Link href="#pricing">Pricing</Link></li>
                <li><Link href="#integrations">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-600">
                <li><Link href="#about">About</Link></li>
                <li><Link href="#blog">Blog</Link></li>
                <li><Link href="#contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-600">
                <li><Link href="#privacy">Privacy</Link></li>
                <li><Link href="#terms">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-gray-600">
            <p>&copy; 2025 Slottie. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
