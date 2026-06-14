import { useEffect, useRef, useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', caseType: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: '', email: '', phone: '', caseType: '', message: '' })
  }

  const contactDetails = [
    { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: Mail, label: 'Email', value: 'advocate@rajeshkumar.in', href: 'mailto:advocate@rajeshkumar.in' },
    { icon: MapPin, label: 'Office', value: 'Chamber 1234, Supreme Court Complex, New Delhi', href: null },
    { icon: Clock, label: 'Hours', value: 'Mon\u2013Sat: 9:00 AM \u2013 6:00 PM', href: null },
  ]

  const caseTypes = ['Criminal Law', 'Civil Litigation', 'Corporate Law', 'Family Law', 'Property Dispute', 'Constitutional Law', 'Other']

  return (
    <section ref={sectionRef} className="section bg-white" id="contact">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-sm font-medium text-gold tracking-wider uppercase mb-4">Contact</div>
          <h2 className="text-4xl md:text-5xl font-serif text-navy mb-6">Schedule a Consultation</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">For legal assistance, please reach out to arrange a confidential consultation.</p>
        </div>
        <div className="grid lg:grid-cols-5 gap-12">
          <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
              {isSubmitted ? (
                <div className="text-center py-16">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-xl font-serif text-navy mb-2">Message Received</h3>
                  <p className="text-gray-500 mb-6">Thank you for reaching out. We will respond within 24 hours.</p>
                  <button onClick={() => setIsSubmitted(false)} className="btn-primary">Send Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label><input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-colors" placeholder="Your full name" /></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-colors" placeholder="you@example.com" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label><input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-colors" placeholder="+91 XXXXX XXXXX" /></div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Case Type</label><select name="caseType" value={formData.caseType} onChange={handleInputChange} required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-colors"><option value="">Select type</option>{caseTypes.map((type, i) => <option key={i} value={type}>{type}</option>)}</select></div>
                  </div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label><textarea name="message" value={formData.message} onChange={handleInputChange} required rows={4} className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-colors resize-none" placeholder="Briefly describe your legal matter..."></textarea></div>
                  <button type="submit" disabled={isSubmitting} className="btn-primary flex items-center justify-center gap-2 w-full disabled:opacity-50">
                    {isSubmitting ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>Sending...</> : <><Send className="w-4 h-4" />Send Message</>}
                  </button>
                  <p className="text-xs text-gray-400 text-center">Your information is kept strictly confidential.</p>
                </form>
              )}
            </div>
          </div>
          <div className={`lg:col-span-2 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="space-y-6">
              {contactDetails.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-gray-600" /></div>
                  <div>
                    <div className="text-sm font-medium text-gray-900 mb-0.5">{item.label}</div>
                    {item.href ? <a href={item.href} className="text-sm text-gray-500 hover:text-gold transition-colors">{item.value}</a> : <div className="text-sm text-gray-500">{item.value}</div>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 p-6 rounded-lg bg-navy text-white">
              <div className="text-sm font-medium text-white/60 uppercase tracking-wider mb-3">Office Location</div>
              <div className="text-white mb-2">Supreme Court of India</div>
              <div className="text-white/60 text-sm leading-relaxed">Tilak Marg, Mandi House<br />New Delhi, Delhi 110001</div>
              <div className="mt-4 text-sm text-white/40">Easily accessible via Janpath Metro Station.</div>
            </div>
            <div className="mt-6 flex gap-4">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex-1 py-3 px-4 rounded-lg bg-emerald-600 text-white text-sm font-medium text-center hover:bg-emerald-700 transition-colors">WhatsApp</a>
              <a href="#" className="flex-1 py-3 px-4 rounded-lg bg-navy text-white text-sm font-medium text-center hover:bg-navy-light transition-colors">Book Meeting</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}