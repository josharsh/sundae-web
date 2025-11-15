'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function DownloadPage() {
  const [mounted, setMounted] = useState(false)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const latestRelease = {
    version: '1.0.0',
    releaseDate: 'June 27, 2025',
    size: '84.6 MB',
    downloadUrl: '/releases/Sundae-1.0.0-arm64.dmg',
    downloadUrlIntel: '/releases/Sundae-1.0.0-x64.dmg',
    releaseNotes: [
      'Initial release with AI writing personas',
      'Smart prompts library with custom templates',
      'Custom vocabulary training',
      'Complete transcription history',
      'Universal macOS app integration',
      'Privacy-first local processing'
    ]
  }

  const handleDownload = async (architecture: 'arm64' | 'x64' = 'arm64') => {
    setDownloading(true)
    
    // Track download analytics
    if (typeof window !== 'undefined' && 'gtag' in window) {
      const gtag = (window as { gtag: (event: string, action: string, params: Record<string, unknown>) => void }).gtag;
      gtag('event', 'download', {
        event_category: 'app',
        event_label: `sundae-${latestRelease.version}-${architecture}`,
        value: 1
      })
    }

    const downloadUrl = architecture === 'x64' ? latestRelease.downloadUrlIntel : latestRelease.downloadUrl
    setTimeout(() => setDownloading(false), 2000)
    window.open(downloadUrl, '_blank')
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-b from-purple-50 to-white pt-24">
        {/* Hero Section */}
        <section className="relative py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 rounded-full px-4 py-2 text-sm font-medium mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Version {latestRelease.version} Available
              </div>

              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 tracking-tight mb-6">
                Download
                <br />
                <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                  Sundae
                </span>
              </h1>

              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                Transform your voice into any writing style instantly. Free forever, no signup required.
              </p>

              {/* Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <button
                  onClick={() => handleDownload('arm64')}
                  disabled={downloading}
                  className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {downloading ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 12a9 9 0 11-6.219-8.56"/>
                      </svg>
                      Downloading...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 group-hover:animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                      </svg>
                      Download for Mac
                      <span className="text-xs opacity-80">(Apple Silicon)</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleDownload('x64')}
                  className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors duration-200 px-4 py-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Intel Mac Version
                </button>
              </div>

              {/* Quick Stats */}
              <div className="flex justify-center items-center gap-8 text-sm text-gray-500 mb-8">
                <span>{latestRelease.size}</span>
                <span>•</span>
                <span>macOS 12.0+</span>
                <span>•</span>
                <span>Free Forever</span>
              </div>
            </div>
          </div>
        </section>

        {/* Installation Instructions */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Installation Guide
              </h2>
              <p className="text-lg text-gray-600">
                Get up and running in under 2 minutes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center text-orange-600 mx-auto mb-6">
                  <span className="text-2xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Download & Open</h3>
                <p className="text-gray-600">
                  Download the DMG file and double-click to open. Drag Sundae to your Applications folder.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center text-orange-600 mx-auto mb-6">
                  <span className="text-2xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Grant Permissions</h3>
                <p className="text-gray-600">
                  Allow microphone access and accessibility permissions when prompted. This enables voice recording and text insertion.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center text-orange-600 mx-auto mb-6">
                  <span className="text-2xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Start Speaking</h3>
                <p className="text-gray-600">
                  Press ⌃⌥Space to start recording. Create your first AI persona and transform your voice instantly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* System Requirements */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  System Requirements
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <strong>Operating System:</strong> macOS 12.0 (Monterey) or later
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <strong>Processor:</strong> Apple Silicon (M1/M2/M3) or Intel
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <strong>Memory:</strong> 4 GB RAM minimum, 8 GB recommended
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <strong>Storage:</strong> 100 MB free disk space
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <strong>Microphone:</strong> Built-in or external microphone
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-orange-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <strong>Optional:</strong> OpenAI API key for AI personas (can be added later)
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  What&apos;s New
                </h2>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-semibold text-gray-900">Version {latestRelease.version}</span>
                    <span className="text-sm text-gray-500">{latestRelease.releaseDate}</span>
                  </div>
                  <ul className="space-y-2">
                    {latestRelease.releaseNotes.map((note, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-orange-500 mt-1">•</span>
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Support Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Need Help?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We&apos;re here to help you get the most out of Sundae
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link 
                href="/docs" 
                className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="text-2xl mb-3">📚</div>
                <h3 className="font-semibold text-gray-900 mb-2">Documentation</h3>
                <p className="text-sm text-gray-600">Complete guides and tutorials</p>
              </Link>
              
              <Link 
                href="/support" 
                className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="text-2xl mb-3">💬</div>
                <h3 className="font-semibold text-gray-900 mb-2">Support</h3>
                <p className="text-sm text-gray-600">Get help from our team</p>
              </Link>
              
              <a 
                href="https://github.com/sundae/sundae/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="text-2xl mb-3">🐛</div>
                <h3 className="font-semibold text-gray-900 mb-2">Report Bug</h3>
                <p className="text-sm text-gray-600">Found an issue? Let us know</p>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
} 