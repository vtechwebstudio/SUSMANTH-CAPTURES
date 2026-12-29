import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  ArrowDown, ArrowRight, Bike, Cake, CalendarDays, Camera, Clapperboard,
  Heart, Home, Landmark, Mail, MapPin, MessageCircle, PenTool, Play,
  Sparkles,
} from 'lucide-react'
import { Navbar } from './components/Navbar'
import { BookingForm } from './components/BookingForm'
import { business, profilePhoto, whatsappUrl } from './data/config'
import { instagramPosts } from './data/instagram'
import './App.css'

const services = [
  { name: 'Wedding Photography', description: 'Elegant wedding coverage shaped around real emotion, atmosphere and meaningful detail.', icon: Camera },
  { name: 'Pre-Wedding Photography', description: 'Personal couple stories created around your chemistry, location and visual mood.', icon: Heart },
  { name: 'Birthday Photography', description: 'Joyful birthday memories captured with natural expressions and vibrant storytelling.', icon: Cake },
  { name: 'Car & Bike Delivery Photography', description: 'Premium delivery moments documented with polished detail, energy and celebration.', icon: Bike },
  { name: 'House Warming Photography', description: 'Warm, thoughtful coverage of your new home and the people who make it special.', icon: Home },
  { name: 'Festivals & Events Photography', description: 'Vibrant coverage of celebrations, traditions, atmosphere and important interactions.', icon: CalendarDays },
  { name: 'Political Campaign Photography', description: 'Purposeful campaign imagery for public appearances, events and community connections.', icon: Landmark },
  { name: 'Custom Shoots', description: 'A tailored photography session planned around your idea, location, mood and creative direction.', icon: Sparkles },
  { name: 'Photo & Video Editing Also Available', description: 'Professional editing support for polished photographs and video stories.', icon: PenTool },
] as const

const why = [
  ['Creative Vision', 'A distinct visual perspective for every person, place and occasion.'],
  ['Attention to Detail', 'Careful observation of light, composition, emotion and the moments between moments.'],
  ['Photography & Cinematography', 'A connected approach to still and moving storytelling.'],
  ['Mobile & Camera Photography', 'Flexible creative tools chosen for the story and environment.'],
  ['Personalized Approach', 'A calm, collaborative process shaped around your expectations.'],
  ['Memorable Visual Stories', 'Images and films designed to preserve feeling, not only appearance.'],
] as const

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 42 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <small className="eyebrow">{children}</small>
}

function App() {
  const reduce = useReducedMotion()
  const [selectedInstagram, setSelectedInstagram] = useState<(typeof instagramPosts)[number] | null>(null)
  useEffect(() => {
    if (!selectedInstagram) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelectedInstagram(null)
    window.addEventListener('keydown', close)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', close)
      document.body.style.overflow = ''
    }
  }, [selectedInstagram])
  const enquiry = (service: string) => window.open(
    whatsappUrl(`Hello SUSMANTH CAPTURES, I would like to enquire about ${service}. Please share availability and details.`),
    '_blank',
    'noopener,noreferrer',
  )
  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })

  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="opening-screen">
          <motion.img
            className="opening-logo"
            src="/images/branding/logo.jpg"
            alt="SUSMANTH CAPTURES original logo"
            initial={reduce ? false : { opacity: 0, scale: .97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.15, ease: 'easeOut' }}
          />
          <button className="opening-scroll" onClick={() => scrollTo('#about')} aria-label="Scroll to explore">
            <span>SCROLL TO EXPLORE</span><ArrowDown />
          </button>
        </section>

        <section id="about" className="section about-section">
          <Reveal className="profile-photo">
            <img src={profilePhoto} alt="Sushmanth, professional photographer and cinematographer" />
          </Reveal>
          <Reveal className="about-copy">
            <Eyebrow>ABOUT SUSHMANTH</Eyebrow>
            <h2>THE PERSON BEHIND THE LENS</h2>
            <p className="lead">Hi, I'm Sushmanth, a professional photographer and cinematographer passionate about capturing meaningful moments and transforming them into beautiful visual stories.</p>
            <p>From camera photography to mobile photography and instant reels, I focus on creativity, emotions and storytelling. Every assignment begins with listening, observing and understanding the feeling that should remain after the moment has passed.</p>
            <div className="about-facts">
              <span><strong>2+</strong><small>YEARS OF EXPERIENCE</small></span>
              <span><Camera /><small>PHOTOGRAPHY</small></span>
              <span><Clapperboard /><small>CINEMATOGRAPHY</small></span>
              <span><Play /><small>INSTANT REELS</small></span>
            </div>
          </Reveal>
        </section>

        <section id="services" className="section services-section">
          <Reveal>
            <Eyebrow>PHOTOGRAPHY SERVICES</Eyebrow>
            <h2>VISUAL SERVICES,<br /><em>PERSONALLY CRAFTED.</em></h2>
            <p className="section-intro">Professional visual services for personal moments, celebrations and brands. No invented prices or packages.</p>
          </Reveal>
          <div className="services-grid">
            {services.map(({ name, description, icon: Icon }, index) => (
              <Reveal className="service-card" key={name}>
                <small>0{index + 1}</small>
                <span className="service-icon"><Icon /></span>
                <h3>{name}</h3>
                <p>{description}</p>
                <button onClick={() => enquiry(name)}>ENQUIRE NOW <ArrowRight size={15} /></button>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section why-section">
          <Reveal>
            <Eyebrow>WHY SUSMANTH CAPTURES</Eyebrow>
            <h2>VISION, CARE<br /><em>& STORY.</em></h2>
          </Reveal>
          <div className="why-grid">
            {why.map(([title, text], index) => (
              <Reveal className="why-card" key={title}>
                <span>0{index + 1}</span><h3>{title}</h3><p>{text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section instagram-section">
          <Reveal>
            <Eyebrow>INSTAGRAM SHOWCASE</Eyebrow>
            <h2>FOLLOW THE<br /><em>VISUAL JOURNEY.</em></h2>
            <p className="section-intro">This is a designed preview area, not a live Instagram feed. Original photography will appear here when supplied.</p>
          </Reveal>
          <div className="instagram-grid">
            {instagramPosts.length > 0 ? instagramPosts.slice(0, 6).map((post, index) => (
              <button className={`instagram-photo instagram-photo-${index + 1}`} onClick={() => setSelectedInstagram(post)} key={post.src} aria-label={`Preview Instagram photograph ${index + 1}`}>
                <img src={post.src} alt={post.alt} loading="lazy" />
                <span><Camera /> VIEW PHOTOGRAPH</span>
              </button>
            )) : Array.from({ length: 6 }, (_, index) => (
              <div className="instagram-placeholder" key={index}>
                <span>ORIGINAL PHOTO</span><small>AVAILABLE WHEN SUPPLIED</small><Camera />
              </div>
            ))}
          </div>
          <a className="outline-button" href={business.instagramUrl} target="_blank" rel="noreferrer"><Camera size={16} /> FOLLOW ON INSTAGRAM</a>
        </section>

        <section id="contact" className="section booking-section">
          <Reveal>
            <Eyebrow>BOOKING & CONTACT</Eyebrow>
            <h2>LET'S CAPTURE<br /><em>YOUR SPECIAL MOMENT.</em></h2>
            <p className="section-intro">Share your event details. The enquiry opens WhatsApp for direct conversation. Opening WhatsApp does not confirm a booking.</p>
          </Reveal>
          <BookingForm />
        </section>

        <section className="contact-strip">
          <div><MapPin /><span><small>LOCATION</small>{business.location}</span></div>
          <a href={whatsappUrl('Hello SUSMANTH CAPTURES, I would like to make an enquiry.')} target="_blank" rel="noreferrer"><MessageCircle /><span><small>WHATSAPP</small>{business.whatsappDisplay}</span></a>
          <a href={`mailto:${business.email}`}><Mail /><span><small>EMAIL</small>{business.email}</span></a>
          <a href={business.instagramUrl} target="_blank" rel="noreferrer"><Camera /><span><small>INSTAGRAM</small>{business.instagramHandle}</span></a>
        </section>
      </main>

      <footer>
        <div className="footer-logo-wrap">
          <div className="footer-brand">
            <img src="/images/branding/logo.jpg" alt="SUSMANTH CAPTURES original logo" />
            <span className="footer-brand-name">SUSMANTH CAPTURES</span>
          </div>
          <p>Every Moment Deserves To Be Remembered.</p>
        </div>
        <nav aria-label="Footer navigation">
          {['Home', 'About', 'Services', 'Contact'].map((label) => (
            <button key={label} onClick={() => scrollTo(`#${label.toLowerCase()}`)}>{label}</button>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} SUSMANTH CAPTURES. All rights reserved.</small>
      </footer>

      <AnimatePresence>
        {selectedInstagram && (
          <motion.div className="instagram-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Instagram photograph preview">
            <button onClick={() => setSelectedInstagram(null)} aria-label="Close Instagram preview">×</button>
            <motion.img src={selectedInstagram.src} alt={selectedInstagram.alt} initial={{ scale: .96 }} animate={{ scale: 1 }} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
