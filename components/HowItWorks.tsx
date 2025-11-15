export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Hit your hotkey & ramble",
      description: "Press ⌃⌥Space and start talking. Stumble over words, say \"um,\" pause mid-thought—Sundae cleans it all up."
    },
    {
      number: "2", 
      title: "Pick your vibe in 1 second",
      description: "Hit ⌘/, type \"email\" or \"tweet\" or \"blog.\" Watch your rambling transform into polished prose instantly."
    },
    {
      number: "3",
      title: "Copy perfect text",
      description: "⌘C to copy your polished text anywhere. Or say \"make it shorter\" to refine. Most people stop here—it's that good."
    }
  ]

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            3 steps to never struggle<br/>
            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
              with writing again
            </span>
          </h2>
        </div>

        <div className="relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute inset-0">
            <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
              <path
                d="M 150 100 Q 400 100 650 100"
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeDasharray="5 5"
                opacity="0.3"
              />
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#EF4444" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="group">
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  {/* Step number with animation */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      {step.number}
                    </div>
                    {/* Pulse effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl animate-ping opacity-0 group-hover:opacity-20" />
                  </div>
                  
                  {/* Icon for each step */}
                  <div className="mb-4">
                    {index === 0 && (
                      <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    )}
                    {index === 1 && (
                      <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                    {index === 2 && (
                      <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                  
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-sm group-hover:text-gray-700 transition-colors duration-300">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 lg:p-12">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              See it in action
            </h3>
            <p className="text-gray-600 mb-8">
              Watch how Sundae transforms a rambling thought into a polished email
            </p>
            <div className="bg-white rounded-2xl p-6 shadow-lg max-w-2xl mx-auto">
              <div className="text-left space-y-4">
                <div className="p-4 bg-gray-100 rounded-lg">
                  <div className="text-sm text-gray-500 mb-2">You ramble:</div>
                  <div className="text-gray-800 italic">
                    "Uh, hey Mark, so like, we had that meeting yesterday about the project thing, and I think we need to like, figure out the timeline stuff because, you know, deadlines are coming up and..."
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg">
                  <div className="text-sm text-orange-600 mb-2">Sundae writes:</div>
                  <div className="text-gray-800 font-medium">
                    "Hi Mark,<br/><br/>Following up on yesterday's meeting about the project timeline. Would love to discuss next steps when you have a moment.<br/><br/>Thanks!<br/>[Your name]"
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}