import Image from 'next/image';

export default function Hero() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
  {/* Animated gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-black to-purple-900/30 animate-pulse" style={{ animationDuration: '4s' }}></div>
  
  {/* Dynamic background image with overlay */}
  <div className="absolute inset-0 opacity-40">
    <Image 
      src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070" 
      fill
      alt="Intense workout training session"
      className="object-cover"
      priority
    />
  </div>

  {/* Diagonal accent stripe */}
  <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-br from-orange-500/20 to-transparent transform skew-x-12 translate-x-1/4"></div>

  {/* Content container */}
  <div className="relative z-10 min-h-screen flex items-center">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left content */}
        <div className="space-y-8 animate-fadeIn">
          {/* Power badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            Transform Your Life
          </div>

          {/* Main headline with gradient */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
            <span className="block text-white mb-2">UNLEASH YOUR</span>
            <span className="block bg-gradient-to-r from-orange-400 via-orange-500 to-purple-500 bg-clip-text text-transparent animate-gradient">
              TRUE POWER
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed max-w-xl">
            Elite training programs designed by certified professionals. From HIIT to yoga, strength to cardio—
            <span className="text-orange-400 font-semibold"> your transformation starts here</span>.
          </p>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-6 py-4">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 rounded-lg bg-orange-500/20 border border-orange-500/50 flex items-center justify-center">
                <span className="text-2xl font-black text-orange-400">50+</span>
              </div>
              <span className="text-sm text-gray-400 uppercase tracking-wide">Classes<br/>Weekly</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 border border-purple-500/50 flex items-center justify-center">
                <span className="text-2xl font-black text-purple-400">15+</span>
              </div>
              <span className="text-sm text-gray-400 uppercase tracking-wide">Expert<br/>Trainers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 border border-blue-500/50 flex items-center justify-center">
                <span className="text-2xl font-black text-blue-400">1K+</span>
              </div>
              <span className="text-sm text-gray-400 uppercase tracking-wide">Success<br/>Stories</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold text-lg rounded-full shadow-2xl shadow-orange-500/50 hover:shadow-orange-500/70 transform hover:scale-105 transition-all duration-300 overflow-hidden">
              <span className="relative z-10 flex items-center justify-center gap-2">
                START FREE TRIAL
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </button>
            
            <button className="group px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold text-lg rounded-full border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transform hover:scale-105 transition-all duration-300">
              <span className="flex items-center justify-center gap-2">
                VIEW MEMBERSHIPS
                <svg className="w-5 h-5 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>

          {/* Trust indicator */}
          <div className="flex items-center gap-3 pt-4">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-black bg-gradient-to-br from-orange-400 to-orange-600"></div>
              <div className="w-10 h-10 rounded-full border-2 border-black bg-gradient-to-br from-purple-400 to-purple-600"></div>
              <div className="w-10 h-10 rounded-full border-2 border-black bg-gradient-to-br from-blue-400 to-blue-600"></div>
            </div>
            <p className="text-sm text-gray-400">
              <span className="text-white font-semibold">500+ members</span> transformed in 2024
            </p>
          </div>
        </div>

        {/* Right content - Feature cards */}
        <div className="hidden lg:flex flex-col gap-6">
          {/* Card 1 - HIIT */}
          <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-orange-500/50 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-500/50">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">HIIT Training</h3>
                <p className="text-gray-400 text-sm">High-intensity workouts that torch calories and build endurance in under 45 minutes.</p>
              </div>
            </div>
          </div>

          {/* Card 2 - Personal Training */}
          <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-purple-500/50 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/50">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Personal Coaching</h3>
                <p className="text-gray-400 text-sm">1-on-1 sessions with certified trainers who create custom plans for your goals.</p>
              </div>
            </div>
          </div>

          {/* Card 3 - Nutrition */}
          <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-blue-500/50 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/50">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Nutrition Plans</h3>
                <p className="text-gray-400 text-sm">Expert meal planning and coaching to fuel your workouts and accelerate results.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Bottom gradient fade */}
  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10"></div>
</div>

<style jsx>{`
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes gradient {
    0%, 100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }

  .animate-fadeIn {
    animation: fadeIn 1s ease-out;
  }

  .animate-gradient {
    background-size: 200% 200%;
    animation: gradient 3s ease infinite;
  }
`}</style>
  );
}