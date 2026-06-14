import { useEffect, useRef, useState } from 'react'

export default function PracticeAreas() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const areas = [
    { title: 'Criminal Law', description: 'Defence in criminal matters including bail applications, trial representation, and appeals. Experience with IPC, NDPS Act, and white-collar offences.', matters: '200+ cases' },
    { title: 'Constitutional Law', description: 'Writ petitions, public interest litigation, and fundamental rights matters before the Supreme Court and High Courts.', matters: '150+ matters' },
    { title: 'Corporate Law', description: 'Business disputes, contract enforcement, mergers & acquisitions, and corporate governance advisory for enterprises of all sizes.', matters: '100+ companies' },
    { title: 'Family Law', description: 'Divorce proceedings, child custody, maintenance claims, and mediation under the Hindu Marriage Act and other personal laws.', matters: '300+ families' },
    { title: 'Property Law', description: 'Real estate disputes, title verification, partition suits, landlord-tenant matters, and RERA compliance.', matters: '250+ properties' },
    { title: 'Civil Litigation', description: 'Contract disputes, recovery suits, injunctions, tort claims, and general civil matters across all courts.', matters: '400+ suits' },
    { title: 'Labour Law', description: 'Industrial disputes, employment contracts, wrongful termination, and compliance with labour legislation.', matters: '120+ matters' },
    { title: 'Arbitration', description: 'Domestic and international arbitration, mediation services, and alternative dispute resolution.', matters: '80+ proceedings' },
  ]

  return (
    <section ref={sectionRef} className="section bg-gray-50" id="practice">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-sm font-medium text-gold tracking-wider uppercase mb-4">Practice Areas</div>
          <h2 className="text-4xl md:text-5xl font-serif text-navy mb-6">Areas of Expertise</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">Comprehensive legal services across multiple domains, backed by decades of experience and a commitment to achieving the best outcomes.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
          {areas.map((area, index) => (
            <div key={index} className={`bg-white p-8 hover:bg-gray-50 transition-colors duration-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${index * 75}ms` }}>
              <div className="text-sm font-medium text-gold mb-3">{area.matters}</div>
              <h3 className="text-xl font-serif font-semibold text-navy mb-3">{area.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}