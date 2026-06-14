import { useState, useEffect } from 'react'
import LawyerHero from './components/LawyerHero'
import AboutSection from './components/AboutSection'
import PracticeAreas from './components/PracticeAreas'
import SuccessStories from './components/SuccessStories'
import Testimonials from './components/Testimonials'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Practice Areas', href: '#practice' },
    { label: 'Success', href: '#success' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="min-h-screen bg-white">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-navy rounded flex items-center justify-center">
              <span className="text-white text-sm font-serif font-bold">RK</span>
            </div>
            <span
              className={`font-serif font-semibold text-lg transition-colors duration-300 ${
                isScrolled ? 'text-navy' : 'text-white'
              }`}
            >
              Rajesh Kumar
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isScrolled
                    ? 'text-gray-600 hover:text-navy'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+919876543210"
              className={`text-sm font-medium px-4 py-2 rounded transition-colors duration-200 ${
                isScrolled
                  ? 'bg-navy text-white hover:bg-navy-light'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              Call Now
            </a>
          </div>
        </div>
      </nav>

      <main>
        <div id="home">
          <LawyerHero />
        </div>
        <AboutSection />
        <PracticeAreas />
        <SuccessStories />
        <Testimonials />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}