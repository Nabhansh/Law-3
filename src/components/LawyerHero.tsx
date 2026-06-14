import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function LawyerHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="min-h-screen flex items-center bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
            <span className="text-white/60 text-sm font-medium tracking-wide">
              Senior Advocate — Supreme Court of India
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-4 leading-[1.1] tracking-tight">
            Rajesh Kumar
          </h1>
          <p className="text-xl md:text-2xl text-white/50 font-light mb-12 max-w-2xl">
            Advocate & Legal Consultant
          </p>
          <p className="text-lg text-white/40 max-w-xl mb-12 leading-relaxed">
            Delivering principled legal representation with integrity and excellence. Over two decades of experience across the Supreme Court, High Courts, and District Courts of India.
          </p>
          <div className="flex flex-wrap gap-12 mb-14">
            <div>
              <div className="text-3xl font-semibold text-white mb-1">25+</div>
              <div className="text-sm text-white/40 uppercase tracking-wider">Years Practice</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-white mb-1">500+</div>
              <div className="text-sm text-white/40 uppercase tracking-wider">Cases Represented</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-white mb-1">98%</div>
              <div className="text-sm text-white/40 uppercase tracking-wider">Success Rate</div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="btn-primary text-center">Schedule Consultation</a>
            <a href="#practice" className="btn-outline-light">View Practice Areas</a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <ChevronDown className="w-5 h-5 text-white/30 animate-bounce" />
      </div>
    </section>
  )
}