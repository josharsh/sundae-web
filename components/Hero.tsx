'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-purple-50 to-white pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100/20 via-transparent to-blue-100/20" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 rounded-full px-4 py-2 text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            Now available for macOS
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight">
            Stop struggling
            <br />
            with words.
            <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
              Just speak.
            </span>
          </h1>

          <p className="mt-8 text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your speech into any writing style you need. From casual notes to professional emails, 
            creative content to technical docs—Sundae&apos;s AI understands context and adapts your voice to 
            <span className="font-semibold text-gray-800">sound exactly how you want</span> in every situation.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/download" 
              className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5 group-hover:animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Free for Mac
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-400 opacity-0 group-hover:opacity-20 transition-opacity duration-200" />
            </Link>
            <p className="text-sm text-gray-500">Free forever • macOS 12.0+ • No signup required</p>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">100%</div>
              <div className="text-sm text-gray-600 mt-1">Private & Local</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">Custom</div>
              <div className="text-sm text-gray-600 mt-1">AI Writing Styles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-yellow-500 to-green-500 bg-clip-text text-transparent">Any</div>
              <div className="text-sm text-gray-600 mt-1">macOS App</div>
            </div>
          </div>
        </div>

        <div className={`mt-20 relative transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-300 to-red-300 blur-3xl opacity-20 animate-pulse" />
            <div className="relative bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-700 hover:border-orange-500/50 transition-all duration-300 group">
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors duration-200 cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors duration-200 cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors duration-200 cursor-pointer" />
                </div>
                <div className="text-xs text-gray-400 font-mono mx-auto group-hover:text-orange-400 transition-colors duration-300">Sundae - Your Voice Assistant</div>
              </div>
              <div className="p-8 bg-gradient-to-b from-gray-900 to-gray-800">
                <div className="flex items-center justify-center gap-2 py-16">
                  {[1, 2, 3, 4, 5].map((i) => {
                    const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-blue-500']
                    const heights = [25, 35, 55, 40, 30] // Fixed heights to avoid hydration mismatch
                    return (
                      <div
                        key={i}
                        className={`w-1.5 ${colors[i-1]} rounded-full animate-pulse hover:scale-110 transition-transform duration-200 cursor-pointer`}
                        style={{
                          height: `${heights[i-1]}px`,
                          animationDelay: `${i * 0.15}s`,
                        }}
                      />
                    )
                  })}
                </div>
                <div className="text-center text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  🎤 Listening for your voice...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}