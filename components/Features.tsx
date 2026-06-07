import React from 'react'

const features = [
  {
    id: 1,
    title: 'AI Predictions with Reasoning',
    description: 'Every signal comes with a plain English explanation. Understand the "why" behind every prediction, not just the "what".',
    icon: (
      <svg className="w-8 h-8 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    metric: '87% avg accuracy',
  },
  {
    id: 2,
    title: 'Real-Time Signal Alerts',
    description: 'Get notified the moment our AI detects a high-confidence trading opportunity. No delays, no missed moves.',
    icon: (
      <svg className="w-8 h-8 text-electric-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    metric: '<15min delay (Pro)',
  },
  {
    id: 3,
    title: 'Explainable AI Engine',
    description: 'No black boxes. Our AI analyzes technical indicators, news sentiment, and market patterns — then explains its logic in simple terms.',
    icon: (
      <svg className="w-8 h-8 text-indigo" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    metric: '100% transparent',
  },
  {
    id: 4,
    title: 'Built for Retail Traders',
    description: 'Designed specifically for active retail traders who want institutional-grade AI insights without the institutional price tag.',
    icon: (
      <svg className="w-8 h-8 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    metric: 'Free tier available',
  },
  {
    id: 5,
    title: 'API Access (Pro/Elite)',
    description: 'Integrate GridNorth signals directly into your own trading tools and workflows with our RESTful API.',
    icon: (
      <svg className="w-8 h-8 text-electric-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    metric: 'Pro/$29 mo+',
  },
  {
    id: 6,
    title: 'Social-Proof Backed',
    description: 'Join thousands of traders already using GridNorth to make smarter, data-driven decisions.',
    icon: (
      <svg className="w-8 h-8 text-indigo" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    metric: '2,400+ waitlist',
  },
]

export default function Features() {
  return (
    <section className="relative py-24 bg-ink-black-light overflow-hidden">
      {/* Data motif background */}
      <div className="absolute inset-0 opacity-5">
        <div className="data-line absolute top-1/3 left-0 right-0" />
        <div className="data-line absolute top-2/3 left-0 right-0" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Why </span>
            <span className="text-gradient">GridNorth</span>
            <span className="text-white">?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            AI-powered insights designed for traders who demand transparency and results.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group relative bg-ink-black border border-gray-800 rounded-xl p-8 hover:border-cyan/50 transition-all duration-300"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan/5 to-electric-teal/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6">{feature.icon}</div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>

                {/* Description */}
                <p className="text-gray-400 mb-4 leading-relaxed">{feature.description}</p>

                {/* Metric badge */}
                <div className="inline-flex items-center px-3 py-1 bg-ink-black-light border border-gray-700 rounded-full">
                  <span className="signal-dot mr-2" />
                  <span className="text-cyan font-jetbrains-mono text-sm">{feature.metric}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof section */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-8 px-8 py-6 bg-ink-black border border-gray-800 rounded-2xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient font-jetbrains-mono">87%</div>
              <div className="text-sm text-gray-400">Avg Accuracy</div>
            </div>
            <div className="w-px h-12 bg-gray-700" />
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient font-jetbrains-mono">2.4K+</div>
              <div className="text-sm text-gray-400">Traders Waiting</div>
            </div>
            <div className="w-px h-12 bg-gray-700" />
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient font-jetbrains-mono">3</div>
              <div className="text-sm text-gray-400">Pricing Tiers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
