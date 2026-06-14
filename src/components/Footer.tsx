import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Practice Areas', href: '#practice' },
    { label: 'Success Stories', href: '#success' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]
  const practiceLinks = ['Criminal Law', 'Constitutional Law', 'Corporate Law', 'Family Law', 'Property Law', 'Civil Litigation']

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <div className="font-serif text-xl font-semibold mb-4">Rajesh Kumar</div>
            <div className="text-white/50 text-sm mb-6">Senior Advocate</div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">Delivering principled legal representation with integrity and excellence. Over two decades of experience across Indian courts.</p>
          </div>
          <div>
            <div className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4">Navigation</div>
            <ul className="space-y-2.5">{quickLinks.map((link, i) => <li key={i}><a href={link.href} className="text-sm text-white/50 hover:text-white transition-colors duration-200">{link.label}</a></li>)}</ul>
          </div>
          <div>
            <div className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4">Practice Areas</div>
            <ul className="space-y-2.5">{practiceLinks.map((area, i) => <li key={i}><a href="#practice" className="text-sm text-white/50 hover:text-white transition-colors duration-200">{area}</a></li>)}</ul>
          </div>
          <div>
            <div className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4">Contact</div>
            <div className="space-y-4">
              <div className="flex items-start gap-3"><Phone className="w-4 h-4 text-white/30 mt-0.5" /><div className="text-sm text-white/70"><div>+91 98765 43210</div><div>+91 11 2345 6789</div></div></div>
              <div className="flex items-start gap-3"><Mail className="w-4 h-4 text-white/30 mt-0.5" /><div className="text-sm text-white/70">advocate@rajeshkumar.in</div></div>
              <div className="flex items-start gap-3"><MapPin className="w-4 h-4 text-white/30 mt-0.5" /><div className="text-sm text-white/70">Chamber 1234<br />Supreme Court Complex<br />New Delhi \u2013 110001</div></div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-white/30">\u00a9 {new Date().getFullYear()} Advocate Rajesh Kumar. All rights reserved.</div>
          <div className="flex gap-6 text-sm text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/60 transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
      <button onClick={scrollToTop} className="fixed bottom-6 right-6 w-10 h-10 bg-navy border border-white/20 rounded-lg flex items-center justify-center hover:bg-navy-light transition-colors duration-200 z-50" aria-label="Scroll to top">
        <ArrowUp className="w-4 h-4 text-white/70" />
      </button>
    </footer>
  )
}