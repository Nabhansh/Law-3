import { useEffect, useRef, useState } from 'react'

export default function SuccessStories() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [counters, setCounters] = useState({ cases: 0, clients: 0, successRate: 0, years: 0 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return
    const targets = { cases: 500, clients: 5000, successRate: 98, years: 25 }
    const duration = 1500, steps = 60, interval = duration / steps
    let step = 0
    const timer = setInterval(() => {
      step++
      const p = step / steps, ease = 1 - Math.pow(1 - p, 3)
      setCounters({ cases: Math.floor(targets.cases * ease), clients: Math.floor(targets.clients * ease), successRate: Math.floor(targets.successRate * ease), years: Math.floor(targets.years * ease) })
      if (step >= steps) clearInterval(timer)
    }, interval)
    return () => clearInterval(timer)
  }, [isVisible])

  const stats = [
    { value: counters.cases, suffix: '+', label: 'Cases Represented' },
    { value: counters.clients, suffix: '+', label: 'Clients Served' },
    { value: counters.successRate, suffix: '%', label: 'Success Rate' },
    { value: counters.years, suffix: '+', label: 'Years of Practice' },
  ]

  const cases = [
    { title: 'Constitutional Rights Matter', court: 'Supreme Court of India', year: '2023', summary: 'Established precedent for digital privacy protections under Article 21 of the Constitution.' },
    { title: 'Corporate Fraud Recovery', court: 'Delhi High Court', year: '2022', summary: 'Secured recovery of ₹50 Crores for over 200 investors affected by a financial fraud scheme.' },
    { title: 'Public Interest Litigation', court: 'National Green Tribunal', year: '2024', summary: 'Obtained orders restricting industrial pollution affecting residential communities in the NCR region.' },
  ]

  return (
    <section ref={sectionRef} className="section bg-white" id="success">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-sm font-medium text-gold tracking-wider uppercase mb-4">Track Record</div>
          <h2 className="text-4xl md:text-5xl font-serif text-navy mb-6">Proven Results</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">Our record reflects a consistent commitment to achieving favourable outcomes for our clients.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className={`text-center p-8 rounded-lg border border-gray-200 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${index * 100}ms` }}>
              <div className="text-4xl font-semibold text-navy mb-2">{stat.value}{stat.suffix}</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-2xl font-serif text-navy mb-8 text-center">Selected Cases</h3>
          <div className="space-y-4">
            {cases.map((c, i) => (
              <div key={i} className="p-6 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors duration-200">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                  <div>
                    <h4 className="text-lg font-semibold text-navy">{c.title}</h4>
                    <p className="text-sm text-gray-500">{c.court} — {c.year}</p>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">Won</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{c.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}