export default function Services() {
  return (
    <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-24 overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500 rounded-full blur-3xl animate-pulse delay-700"></div>
  </div>

  <div className="container mx-auto px-4 relative z-10">
    {/* Section header */}
    <div className="text-center mb-20">
      <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-2 mb-6">
        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
        <span className="text-emerald-400 font-semibold text-sm tracking-wider uppercase">Transform Your Body & Mind</span>
      </div>
      <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">
        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400">Training Programs</span>
      </h2>
      <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
        Choose your path to greatness. Every program is designed by certified experts to deliver real, measurable results.
      </p>
    </div>

    {/* Services grid - unique asymmetric layout */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
      {/* HIIT & Strength Training - Large featured card */}
      <div className="lg:col-span-7 group relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative h-full p-8 md:p-12 flex flex-col">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-full px-4 py-1.5">
                <span className="text-emerald-400 font-bold text-sm">MOST POPULAR</span>
              </div>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
              High-Intensity Training
            </h3>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Burn fat, build muscle, and boost endurance with our signature HIIT and strength training programs. Sessions combine explosive cardio bursts with heavy compound lifts for maximum results.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">45-60 Min</p>
                  <p className="text-slate-400 text-xs">Per Session</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">All Levels</p>
                  <p className="text-slate-400 text-xs">Scalable</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              <span className="bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-full text-sm font-medium">Circuit Training</span>
              <span className="bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-full text-sm font-medium">Powerlifting</span>
              <span className="bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-full text-sm font-medium">Metabolic Conditioning</span>
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-4 rounded-xl transition-all duration-300 group-hover:shadow-lg group-hover:shadow-emerald-500/50 flex items-center justify-center gap-2">
            <span>View Schedule</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Yoga & Mobility - Vertical card */}
      <div className="lg:col-span-5 group relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-cyan-500/0 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative h-full p-8 flex flex-col">
          <div className="flex-1">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
              </svg>
            </div>
            
            <h3 className="text-3xl font-black text-white mb-4 tracking-tight">
              Yoga & Flexibility
            </h3>
            <p className="text-slate-300 leading-relaxed mb-6">
              Find balance, improve flexibility, and reduce stress through power yoga, vinyasa flow, and dedicated mobility sessions. Perfect for recovery and mindfulness.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                <span className="text-slate-300 text-sm">Hot Yoga Studio</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                <span className="text-slate-300 text-sm">Stretch & Recovery</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                <span className="text-slate-300 text-sm">Meditation Classes</span>
              </div>
            </div>
          </div>

          <button className="w-full bg-cyan-500/10 hover:bg-cyan-500 border border-cyan-500/50 hover:border-cyan-500 text-cyan-400 hover:text-white font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
            <span>Explore Classes</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    {/* Bottom row - Three equal cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Cycling Studio */}
      <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-orange-500/50 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative p-8">
          <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-black text-white mb-3 tracking-tight">
            Spin Studio
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-6">
            High-energy cycling classes with immersive lighting and heart-pumping music. Torch calories and build endurance.
          </p>
          
          <div className="flex items-center gap-2 mb-6">
            <div className="flex-1 bg-slate-800 rounded-full h-2">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 h-full rounded-full" style={{width: '92%'}}></div>
            </div>
            <span className="text-orange-400 font-bold text-xs">92% Full</span>
          </div>

          <button className="w-full bg-orange-500/10 hover:bg-orange-500 border border-orange-500/50 hover:border-orange-500 text-orange-400 hover:text-white font-bold py-3 rounded-xl transition-all duration-300 text-sm">
            Reserve Bike
          </button>
        </div>
      </div>

      {/* Personal Training */}
      <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative p-8">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-black text-white mb-3 tracking-tight">
            1-on-1 Coaching
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-6">
            Work directly with certified trainers for personalized programs, nutrition guidance, and accountability.
          </p>
          
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400 text-xs">Next Available</span>
              <span className="text-purple-400 font-bold text-xs">2 Slots Left</span>
            </div>
            <p className="text-white font-bold text-sm">Tomorrow, 6:00 AM</p>
          </div>

          <button className="w-full bg-purple-500/10 hover:bg-purple-500 border border-purple-500/50 hover:border-purple-500 text-purple-400 hover:text-white font-bold py-3 rounded-xl transition-all duration-300 text-sm">
            Book Session
          </button>
        </div>
      </div>

      {/* Nutrition Coaching */}
      <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-green-500/50 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative p-8">
          <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-black text-white mb-3 tracking-tight">
            Meal Planning
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-6">
            Custom nutrition plans designed by registered dietitians to fuel your workouts and accelerate results.
          </p>
          
          <div className="space-y-2 mb-6">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-slate-300 text-xs">Macro Tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-slate-300 text-xs">Recipe Database</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-slate-300 text-xs">Weekly Check-ins</span>
            </div>
          </div>

          <button className="w-full bg-green-500/10 hover:bg-green-500 border border-green-500/50 hover:border-green-500 text-green-400 hover:text-white font-bold py-3 rounded-xl transition-all duration-300 text-sm">
            Get Started
          </button>
        </div>
      </div>
    </div>

    {/* Bottom CTA banner */}
    <div className="mt-12 relative bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 rounded-3xl p-8 md:p-12 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
      
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tight">
            Not Sure Where to Start?
          </h3>
          <p className="text-white/90 text-lg">
            Book a free consultation with our fitness experts and get a personalized training roadmap.
          </p>
        </div>
        
        <button className="flex-shrink-0 bg-white hover:bg-slate-100 text-slate-900 font-black px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-3 whitespace-nowrap">
          <span>Free Consultation</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</section>
  );
}