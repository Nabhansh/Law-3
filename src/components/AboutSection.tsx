import { useEffect, useRef, useState } from 'react'
import { Scale, Award, BookOpen, Building2 } from 'lucide-react'

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const credentials = [
    { icon: Scale, label: 'Bar Council of Delhi', detail: 'Enrolled 1998' },
    { icon: Building2, label: 'Supreme Court', detail: 'Empanelled Advocate' },
    { icon: Award, label: 'Delhi High Court', detail: 'Standing Counsel' },
    { icon: BookOpen, label: 'Faculty of Law', detail: 'University of Delhi' },
  ]

  return (
    <section ref={sectionRef} className="section bg-white" id="about">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="bg-navy rounded-lg p-10 text-white">
              <div className="w-full aspect-[4/5] bg-navy-light rounded-lg mb-8 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
                <div className="text-center relative z-10">
                  <div className="text-7xl mb-6 opacity-80">\u2696</div>
                  <div className="font-serif text-2xl font-semibold">Rajesh Kumar</div>
                  <div className="text-white/50 text-sm mt-2 tracking-wider uppercase">Senior Advocate</div>
                </div>
              </div>
              <div className="space-y-3">
                {credentials.map((cred, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/70">
                    <cred.icon className="w-4 h-4 text-white/40" />
                    <span className="text-sm">{cred.label} — {cred.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="text-sm font-medium text-gold tracking-wider uppercase mb-4">About</div>
            <h2 className="text-4xl md:text-5xl font-serif text-navy mb-8 leading-tight">A Tradition of Legal Excellence</h2>
            <div className="space-y-5 text-gray-600 leading-relaxed mb-10">
              <p>With over twenty-five years of dedicated practice in the Indian legal system, Rajesh Kumar has built a reputation for principled advocacy and meticulous case preparation.</p>
              <p>A graduate of the Faculty of Law at the University of Delhi, he began his career with a commitment to upholding constitutional values and delivering results for his clients.</p>
              <p>His practice encompasses criminal defence, constitutional law, corporate litigation, and civil disputes. He has represented clients before the Supreme Court of India, multiple High Courts, and tribunals across the country.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg border border-gray-200"><div className="text-2xl font-semibold text-navy mb-1">25+</div><div className="text-sm text-gray-500">Years of Practice</div></div>
              <div className="p-4 rounded-lg border border-gray-200"><div className="text-2xl font-semibold text-navy mb-1">5,000+</div><div className="text-sm text-gray-500">Clients Represented</div></div>
              <div className="p-4 rounded-lg border border-gray-200"><div className="text-2xl font-semibold text-navy mb-1">Supreme Court</div><div className="text-sm text-gray-500">Empanelled</div></div>
              <div className="p-4 rounded-lg border border-gray-200"><div className="text-2xl font-semibold text-navy mb-1">Delhi NCR</div><div className="text-sm text-gray-500">Primary Jurisdiction</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}