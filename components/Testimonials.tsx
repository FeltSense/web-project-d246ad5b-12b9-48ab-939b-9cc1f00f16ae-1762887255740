import Image from 'next/image';

export default function Testimonials() {
  return (
    <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-24 overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section Header */}
    <div className="text-center mb-16">
      <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-4">
        <span className="text-orange-400 text-sm font-bold tracking-wider uppercase">Real Results</span>
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
        <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
          Success Stories
        </span>
      </h2>
      <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
        Real transformations from real people who decided to take control
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
      
      {/* Testimonial 1 - Featured */}
      <div className="lg:col-span-2 group relative bg-gradient-to-br from-slate-900/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 md:p-10 hover:border-orange-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-orange-500/20 to-transparent rounded-bl-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
        
        <div className="relative">
          {/* Stats Bar */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl px-4 py-2">
              <div className="text-orange-400 text-2xl font-black">-42 lbs</div>
              <div className="text-slate-400 text-xs uppercase tracking-wide">Weight Lost</div>
            </div>
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl px-4 py-2">
              <div className="text-cyan-400 text-2xl font-black">6 Months</div>
              <div className="text-slate-400 text-xs uppercase tracking-wide">Timeline</div>
            </div>
            <div className="bg-pink-500/10 border border-pink-500/30 rounded-xl px-4 py-2">
              <div className="text-pink-400 text-2xl font-black">5 Days/Week</div>
              <div className="text-slate-400 text-xs uppercase tracking-wide">Training</div>
            </div>
          </div>

          {/* Quote */}
          <div className="mb-6">
            <svg className="w-12 h-12 text-orange-500/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-slate-200 text-lg md:text-xl leading-relaxed mb-6">
              "I was skeptical about joining another gym, but the personalized HIIT and strength training program changed everything. My trainer Marcus helped me drop 42 pounds in 6 months while actually gaining muscle. The 5:30 AM classes became my favorite part of the day. I went from barely doing 5 push-ups to competing in my first Spartan Race. The nutrition coaching was the missing piece I needed all along."
            </p>
          </div>

          {/* Author */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-orange-500/50">
                <Image 
                  src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop" 
                  width={64} 
                  height={64} 
                  alt="Michael Chen profile" 
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            </div>
            <div>
              <div className="text-white font-bold text-lg">Michael Chen</div>
              <div className="text-slate-400 text-sm">Software Engineer • Premium Member</div>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-orange-400 text-xs">⚡</span>
                <span className="text-slate-500 text-xs">Joined March 2023</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="group relative bg-gradient-to-br from-slate-900/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-1">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-bl-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
        
        <div className="relative">
          {/* Achievement Badge */}
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-3 py-1.5 mb-4">
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider">Yoga Master</span>
          </div>

          <div className="mb-6">
            <svg className="w-10 h-10 text-cyan-500/30 mb-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-slate-200 text-base leading-relaxed mb-6">
              "After my second child, I struggled with chronic back pain and anxiety. The sunrise yoga classes with instructor Sarah literally changed my life. In 4 months, I went from barely touching my toes to teaching a headstand workshop. My posture improved, back pain vanished, and I sleep through the night now. The community here is incredibly supportive."
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-cyan-500/50">
              <Image 
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" 
                width={56} 
                height={56} 
                alt="Jessica Rodriguez profile" 
                className="object-cover"
              />
            </div>
            <div>
              <div className="text-white font-bold">Jessica Rodriguez</div>
              <div className="text-slate-400 text-sm">Marketing Director • VIP</div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="group relative bg-gradient-to-br from-slate-900/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 hover:border-pink-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-pink-500/10 hover:-translate-y-1">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-500/20 to-transparent rounded-bl-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
        
        <div className="relative">
          <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/30 rounded-full px-3 py-1.5 mb-4">
            <span className="text-pink-400 text-xs font-bold uppercase tracking-wider">Strength Champion</span>
          </div>

          <div className="mb-6">
            <svg className="w-10 h-10 text-pink-500/30 mb-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-slate-200 text-base leading-relaxed mb-6">
              "Started as a complete beginner at 58 years old. Coach Andre&apos;s strength training program helped me deadlift 225 lbs at 60! My bone density improved, doctor reduced my osteoporosis medication, and I have more energy than I did at 40. The senior-focused classes made me feel welcome and capable."
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-pink-500/50">
              <Image 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" 
                width={56} 
                height={56} 
                alt="Robert Martinez profile" 
                className="object-cover"
              />
            </div>
            <div>
              <div className="text-white font-bold">Robert Martinez</div>
              <div className="text-slate-400 text-sm">Retired Teacher • Premium</div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial 4 */}
      <div className="lg:col-span-2 group relative bg-gradient-to-br from-slate-900/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-transparent rounded-bl-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
        
        <div className="relative">
          {/* Progress Indicators */}
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-xl px-4 py-2">
              <span className="text-2xl">💪</span>
              <div>
                <div className="text-purple-400 font-black text-sm">15% Body Fat</div>
                <div className="text-slate-500 text-xs">From 28%</div>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-xl px-4 py-2">
              <span className="text-2xl">🏃</span>
              <div>
                <div className="text-orange-400 font-black text-sm">Half Marathon</div>
                <div className="text-slate-500 text-xs">Completed 1:47</div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <svg className="w-10 h-10 text-purple-500/30 mb-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-slate-200 text-lg leading-relaxed mb-6">
              "The combination of cycling classes, nutrition coaching, and personal training sessions transformed me completely. I dropped from 28% to 15% body fat in 8 months and ran my first half marathon. Coach Lisa&apos;s meal prep guidance was game-changing—I learned to fuel my body properly instead of crash dieting. The 6 PM cycling classes are intense but addictive. Best investment in myself I&apos;ve ever made."
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-purple-500/50">
                <Image 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" 
                  width={64} 
                  height={64} 
                  alt="Amanda Foster profile" 
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-500 rounded-lg flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div>
              <div className="text-white font-bold text-lg">Amanda Foster</div>
              <div className="text-slate-400 text-sm">Entrepreneur • VIP Member</div>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-slate-500 text-xs">• 11 months member</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="mt-16 text-center">
      <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-orange-500/10 via-pink-500/10 to-purple-500/10 border border-slate-700/50 rounded-2xl p-6 sm:p-8">
        <div className="text-left">
          <div className="text-white font-bold text-xl mb-1">Ready to write your success story?</div>
          <div className="text-slate-400 text-sm">Join 500+ members transforming their lives</div>
        </div>
        <button className="whitespace-nowrap bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold px-8 py-4 rounded-xl hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105">
          Start Free Trial
        </button>
      </div>
    </div>
  </div>
</section>
  );
}