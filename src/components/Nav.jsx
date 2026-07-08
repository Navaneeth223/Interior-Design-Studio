import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['Portfolio', 'Services', 'Process', 'About', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.getElementById(id.toLowerCase())
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-bone border-b border-ink/10 py-4'
            : 'bg-transparent py-6'
        }`}
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Wordmark */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="flex flex-col leading-none"
          >
            <span
              className="text-xl tracking-widest uppercase text-ink"
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, letterSpacing: '0.18em' }}
            >
              Atelier
            </span>
            <span
              className="text-xs tracking-[0.3em] uppercase text-taupe mt-0.5"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
            >
              Muscat
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, link)}
                className="text-xs tracking-[0.15em] uppercase text-ink/70 hover:text-taupe transition-colors duration-300"
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'Contact')}
              className="text-xs tracking-[0.15em] uppercase border border-ink/40 hover:border-taupe hover:text-taupe text-ink/70 px-5 py-2.5 rounded-full transition-all duration-300"
            >
              Book a Consultation
            </a>
          </nav>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 z-60"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-px w-6 bg-ink transition-all duration-300 origin-center ${
                menuOpen ? 'rotate-45 translate-y-[5px]' : ''
              }`}
            />
            <span
              className={`block h-px w-4 bg-ink transition-all duration-300 ${
                menuOpen ? 'opacity-0 w-0' : ''
              }`}
            />
            <span
              className={`block h-px w-6 bg-ink transition-all duration-300 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-bone flex flex-col justify-center px-10"
          >
            <nav className="flex flex-col gap-8">
              {links.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => handleNavClick(e, link)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
                  className="text-3xl text-ink hover:text-taupe transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
                >
                  {link}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'Contact')}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + links.length * 0.08, duration: 0.5, ease: 'easeOut' }}
                className="mt-4 self-start text-xs tracking-[0.2em] uppercase border border-taupe text-taupe px-6 py-3 rounded-full"
              >
                Book a Consultation
              </motion.a>
            </nav>

            <div className="absolute bottom-10 left-10 text-xs tracking-[0.2em] uppercase text-ink/40">
              Muscat, Oman
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
