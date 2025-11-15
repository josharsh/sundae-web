export default function Pricing() {
  const plans = [
    {
      name: "Sundae",
      price: "Free",
      period: "forever",
      description: "All features included. No limits, no subscriptions.",
      features: [
        "Unlimited transcriptions",
        "Custom AI writing personas",
        "Smart prompts library",
        "Complete transcription history",
        "Custom vocabulary training",
        "Universal app integration",
        "Local privacy-first processing",
        "Regular feature updates"
      ],
      cta: "Download for Mac",
      popular: true,
      href: "/download"
    }
  ]

  const futureFeatures = [
    {
      icon: "🌐",
      title: "Multi-language Support",
      description: "Support for 100+ languages with auto-detection"
    },
    {
      icon: "☁️", 
      title: "Cloud Sync",
      description: "Sync your personas and vocabulary across devices"
    },
    {
      icon: "🤖",
      title: "Advanced AI Models",
      description: "Access to latest OpenAI models for enhanced transformation"
    },
    {
      icon: "👥",
      title: "Team Collaboration",
      description: "Share writing styles and prompts with your team"
    }
  ]

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Simple pricing.<br/>
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Actually, it&apos;s free.
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sundae is completely free to use. We believe powerful writing tools should be accessible to everyone. 
            No subscriptions, no hidden fees, no feature limits.
          </p>
        </div>

        <div className="flex justify-center mb-20">
          <div className="max-w-md w-full">
            {plans.map((plan, index) => (
              <div 
                key={index}
                className="relative bg-white rounded-2xl p-8 ring-2 ring-orange-400 shadow-2xl"
              >
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Available Now
                  </span>
                </div>

                <div className="text-center mb-8">
                  <h3 className="text-3xl font-semibold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-2">
                    <span className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 ml-2">
                      {plan.period}
                    </span>
                  </div>
                  <p className="text-gray-600">
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a 
                  href={plan.href}
                  className="block w-full py-4 px-6 rounded-xl font-semibold transition-all duration-200 bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-lg hover:shadow-xl text-center"
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Future Features */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Coming Soon</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We&apos;re constantly improving Sundae. Here&apos;s what we&apos;re working on next.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {futureFeatures.map((feature, index) => (
              <div 
                key={index}
                className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Have a feature request? We&apos;d love to hear from you.
          </p>
          <div className="flex justify-center items-center gap-8 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Open source friendly
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Privacy focused
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Community driven
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}