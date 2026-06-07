import React from 'react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink-black">
      {/* Background data motif */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 signal-dot animate-pulse" />
        <div className="absolute top-40 right-20 signal-dot animate-pulse delay-75" />
        <div className="absolute bottom-32 left-1/4 signal-dot animate-pulse delay-150" />
        <div className="absolute top-60 right-1/3 signal-dot animate-pulse delay-300" />
        <div className="data-line absolute top-1/4 left-0 right-0" />
        <div className="data-line absolute top-2/4 left-0 right-0" />
        <div className="data-line absolute top-3/4 left-0 right-0" />
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan/20 rounded-full blur-3xl animate-pulse-slow delay-1000" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Signal badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-cyan/30 rounded-full bg-ink-black-light/50 backdrop-blur-sm">
          <span className="signal-dot" />
          <span className="text-cyan font-jetbrains-mono text-sm">AI PREDICTIONS LIVE</span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <span className="text-white">Trade with</span>
          <br />
          <span className="text-gradient">AI-Powered</span>
          <br />
          <span className="text-white">Conviction</span>
        </h1>

        {/* Value prop */}
        <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto font-light">
          GridNorth predicts stock movements before they happen — and explains every signal in plain English.
        </p>
        <p className="text-lg text-cyan font-jetbrains-mono mb-12 max-w-2xl mx-auto">
          No black boxes. No guesswork. Just actionable AI insights for retail traders.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button className="glow-effect px-8 py-4 bg-indigo hover:bg-indigo/90 text-white font-semibold rounded-lg text-lg transition-all hover:scale-105">
            Join the Waitlist
          </button>
          <button className="px-8 py-4 border border-cyan/50 text-cyan hover:bg-cyan/10 font-semibold rounded-lg text-lg transition-all">
            See How It Works
          </button>
        </div>

        {/* Live signal preview */}
        <div className="max-w-2xl mx-auto bg-ink-black-light/80 backdrop-blur-md border border-gray-800 rounded-xl p-6 font-jetbrains-mono text-sm">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-800">
            <span className="text-gray-400">LIVE SIGNAL PREVIEW</span>
            <span className="signal-dot" />
          </div>
          <div className="space-y-3 text-left">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">AAPL</span>
              <span className="text-electric-teal">▲ BUY SIGNAL</span>
              <span className="text-gray-400">87% confidence</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">TSLA</span>
              <span className="text-red-400">▼ SELL SIGNAL</span>
              <span className="text-gray-400">92% confidence</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">MSFT</span>
              <span className="text-electric-teal">▲ BUY SIGNAL</span>
              <span className="text-gray-400">79% confidence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
