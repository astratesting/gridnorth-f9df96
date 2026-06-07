import Hero from '@/components/Hero'
import Features from '@/components/Features'
import CTA from '@/components/CTA'

export default function Home() {
  return (
    <main className="min-h-screen bg-ink-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-ink-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan to-electric-teal rounded-lg flex items-center justify-center">
                <span className="font-jetbrains-mono font-bold text-ink-black text-sm">GN</span>
              </div>
              <span className="font-space-grotesk font-bold text-xl text-white">
                Grid<span className="text-gradient">North</span>
              </span>
            </div>

            {/* Nav links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-cyan transition-colors text-sm">
                Features
              </a>
              <a href="#pricing" className="text-gray-300 hover:text-cyan transition-colors text-sm">
                Pricing
              </a>
              <a href="#waitlist" className="text-gray-300 hover:text-cyan transition-colors text-sm">
                Waitlist
              </a>
            </div>

            {/* CTA button */}
            <button className="px-6 py-2 bg-indigo hover:bg-indigo/90 text-white text-sm font-semibold rounded-lg transition-all hover:scale-105">
              Join Waitlist
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <div id="features">
        <Features />
      </div>

      {/* Pricing Teaser & CTA Section */}
      <div id="pricing">
        <CTA />
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-ink-black-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand column */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan to-electric-teal rounded-lg flex items-center justify-center">
                  <span className="font-jetbrains-mono font-bold text-ink-black text-sm">GN</span>
                </div>
                <span className="font-space-grotesk font-bold text-xl text-white">
                  Grid<span className="text-gradient">North</span>
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-4 max-w-md">
                AI-powered stock predictions with plain English explanations. Built for retail traders who want explainable AI signals.
              </p>
              <p className="text-gray-500 text-xs font-jetbrains-mono">
                © 2026 GridNorth. All rights reserved.
              </p>
            </div>

            {/* Product links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan text-sm transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan text-sm transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan text-sm transition-colors">
                    API Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan text-sm transition-colors">
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            {/* Company links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan text-sm transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan text-sm transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan text-sm transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan text-sm transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-cyan text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-cyan text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-cyan text-sm transition-colors">
                Disclaimer
              </a>
            </div>
            <div className="text-gray-500 text-xs font-jetbrains-mono">
              Built with AI for traders who demand transparency
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
