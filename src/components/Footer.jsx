const navLinks = ['Portfolio', 'Services', 'Process', 'About', 'Contact']

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>
  )
}

export default function Footer() {
  const handleNavClick = (e, id) => {
    e.preventDefault()
    const target = document.getElementById(id.toLowerCase())
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-ink/10 bg-bone px-6 py-14">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          {/* Wordmark */}
          <div className="flex flex-col leading-none">
            <span
              className="text-base tracking-widest uppercase text-ink"
              style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, letterSpacing: '0.18em' }}
            >
              Atelier
            </span>
            <span
              className="text-[10px] tracking-[0.3em] uppercase text-taupe mt-0.5"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
            >
              Muscat
            </span>
          </div>

          {/* Nav links */}
          <nav
            className="flex flex-wrap gap-x-8 gap-y-3"
            aria-label="Footer navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, link)}
                className="text-xs tracking-[0.15em] uppercase text-ink/50 hover:text-taupe transition-colors duration-300"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-5">
            <a
              href="https://instagram.com/ateliermuscat"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/40 hover:text-taupe transition-colors duration-300"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://wa.me/96891234567"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/40 hover:text-taupe transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <hr className="hairline mt-10 mb-6" />

        <p
          className="text-[11px] tracking-[0.15em] text-ink/35"
          style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
        >
          &copy; {new Date().getFullYear()} Atelier Muscat. All rights reserved. Muscat, Sultanate of Oman.
        </p>
      </div>
    </footer>
  )
}
