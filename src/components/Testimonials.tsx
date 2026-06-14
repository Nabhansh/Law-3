import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const testimonials = [
    { text: 'Rajesh Kumar handled our company\'s complex merger with exceptional professionalism. His attention to detail and strategic approach ensured a smooth transaction. We continue to retain his services for all corporate matters.', name: 'Priya Sharma', role: 'Managing Director, Sharma Enterprises' },
    { text: 'During a challenging property dispute involving multiple parties, Mr. Kumar\'s expertise was invaluable. He navigated the complexities with clarity and secured a fair resolution. His counsel is highly recommended.', name: 'Amit Patel', role: 'Real Estate Developer' },
    { text: 'I engaged Mr. Kumar for a family law matter and found him to be both thorough and compassionate. He explained every step of the process and ensured my interests were protected throughout the proceedings.', name: 'Sunita Reddy', role: 'IT Professional' },
    { text: 'Our NGO was facing regulatory challenges that threatened our operations. Mr. Kumar resolved the immediate issues and helped us establish proper compliance procedures. His understanding of the legal framework is impressive.', name: 'Rajesh Verma', role: 'Director, Jan Seva Foundation' },
  ]

  const next = () => setCurrentIndex((p) => (p + 1) % testimonials.length)
  const prev = () => setCurrentIndex((p) => (p - 1 + testimonials.length) % testimonials.length)

  return (
    <section ref={sectionRef} className="section bg-gray-50" id="testimonials">
      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-sm font-medium text-gold tracking-wider uppercase mb-4">Testimonials</div>
          <h2 className="text-4xl md:text-5xl font-serif text-navy mb-6">Client Feedback</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">Our clients' experiences reflect our commitment to professional excellence.</p>
        </div>
        <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-white rounded-lg p-8 md:p-12 border border-gray-200 relative">
            <div className="absolute top-8 left-8 text-6xl text-gray-100 font-serif leading-none select-none">"</div>
            <div className="relative z-10 min-h-[200px] flex flex-col justify-center">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 italic">{testimonials[currentIndex].text}</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-navy">{testimonials[currentIndex].name}</div>
                  <div className="text-sm text-gray-500">{testimonials[currentIndex].role}</div>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={prev} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors duration-200" aria-label="Previous testimonial">
                    <ChevronLeft className="w-4 h-4 text-gray-600" />
                  </button>
                  <span className="text-sm text-gray-400 tabular-nums">{currentIndex + 1} / {testimonials.length}</span>
                  <button onClick={next} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors duration-200" aria-label="Next testimonial">
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-colors duration-200 ${index === currentIndex ? 'bg-navy' : 'bg-gray-300 hover:bg-gray-400'}`} aria-label={`Go to testimonial ${index + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}