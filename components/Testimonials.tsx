export default function Testimonials() {
  const testimonials = [
    {
      content: "I went from dreading weekly reports to speaking them during my commute. Last month I shipped 12 product updates instead of my usual 6. Sundae literally doubled my output.",
      author: "Sarah C.",
      role: "Product Manager",
      company: "Leading fintech company"
    },
    {
      content: "Used to spend 2 hours on investor updates. Now I speak for 15 minutes, pick 'Professional Email' persona, and I'm done. Raised our Series A with updates written by voice.",
      author: "Marcus J.", 
      role: "Founder & CEO",
      company: "B2B SaaS startup"
    },
    {
      content: "Dyslexia made me avoid writing for years. Now I voice 20+ Slack messages daily, write blog posts during walks, and lead client calls with confidence. Game changer.",
      author: "Emily R.",
      role: "Creative Director",
      company: "Top design agency"
    }
  ]

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Real people. Real results.<br/>
            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
              Real productivity.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="mb-6">
                <svg className="w-8 h-8 text-purple-400" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M12 2C6.477 2 2 6.477 2 12v18h10V12c0-2.761 2.239-5 5-5h3V2H12zM27 2c-5.523 0-10 4.477-10 10v18h10V12c0-2.761 2.239-5 5-5V2h-5z"/>
                </svg>
              </div>
              
              <blockquote className="text-gray-800 text-lg leading-relaxed mb-6">
                "{testimonial.content}"
              </blockquote>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white rounded-full px-8 py-4 shadow-sm">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full border-2 border-white"
                />
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <div className="text-sm text-gray-600">5.0 from 2,847+ users</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}