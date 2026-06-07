import React from 'react'

const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started with AI predictions.',
    features: [
      '3 signals per day',
      '15-minute delay',
      'Basic explanations',
      'Email support',
    ],
    cta: 'Get Started Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: 'per month',
    description: 'For active traders who need real-time insights.',
    features: [
      'Unlimited real-time signals',
      'Detailed explanations',
      'API access',
      'Priority support',
      'Advanced analytics',
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Elite',
    price: '$79',
    period: 'per month',
    description: 'Maximum power for serious retail traders.',
    features: [
      'Everything in Pro',
      'Custom signal parameters',
      'White-glove onboarding',
      'Direct API integration help',
      'Dedicated account manager',
    ],
    cta: 'Go Elite',
    highlighted: false,
  },
]

export default function CTA() {
  return (
    <section className="relative py-24 bg-ink-black overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Waitlist CTA */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Ready to Trade with </span>
            <span className="text-gradient">Conviction</span>
            <span className="text-white">?</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join 2,400+ traders on the waitlist. Be the first to know when we launch.
          </p>

          {/* Email signup form */}
          <form className="max-w-md mx-auto" action="#" method="POST">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-ink-black-light border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20 font-jetbrains-mono"
                required
              />
              <button
                type="submit"
                className="glow-effect px-8 py-4 bg-indigo hover:bg-indigo/90 text-white font-semibold rounded-lg transition-all hover:scale-105 whitespace-nowrap"
              >
                Join Waitlist
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              No spam. No credit card required. Unsubscribe anytime.
            </p>
          </form>
        </div>

        {/* Pricing teaser */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-4">Simple, Transparent Pricing</h3>
          <p className="text-gray-400">Start free. Upgrade when you're ready.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-8 ${
                tier.highlighted
                  ? 'bg-gradient-to-b from-indigo/20 to-cyan/20 border-2 border-cyan'
                  : 'bg-ink-black-light border border-gray-800'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan text-ink-black text-sm font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="text-center mb-8">
                <h4 className="text-2xl font-bold text-white mb-2">{tier.name}</h4>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-white">{tier.price}</span>
                  <span className="text-gray-400 ml-2">/{tier.period}</span>
                </div>
                <p className="text-gray-400 text-sm">{tier.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-electric-teal mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-lg font-semibold transition-all hover:scale-105 ${
                  tier.highlighted
                    ? 'bg-cyan text-ink-black hover:bg-cyan/90'
                    : 'bg-ink-black-light border border-gray-700 text-white hover:border-cyan/50'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">Questions? Email us at hello@gridnorth.ai</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-gray-400 hover:text-cyan transition-colors">
              <span className="sr-only">Twitter</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-cyan transition-colors">
              <span className="sr-only">GitHub</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-cyan transition-colors">
              <span className="sr-only">LinkedIn</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
