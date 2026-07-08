import { motion } from 'framer-motion'

export default function Hero() {
  const handleBooking = (e) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=85&auto=format&fit=crop"
          alt="Warm minimal living room interior"
          className="w-full h-full object-cover object-center"
        />
        {/* Warm dark overlay — bottom-heavy for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(35,32,25,0.18) 0%, rgba(35,32,25,0.12) 40%, rgba(35,32,25,0.55) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-14 lg:px-20 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <p
            className="text-xs tracking-[0.3em] uppercase text-bone/75 mb-5"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
          >
            Muscat Interior Design Studio
          </p>

          {/* Headline */}
          <h1
            className="text-[2.6rem] md:text-[3.6rem] lg:text-[4.2rem] leading-[1.1] text-bone mb-6"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Spaces that feel like
            <br />
            they&apos;ve always been yours.
          </h1>

          {/* Supporting line */}
          <p
            className="text-base md:text-lg text-bone/75 mb-10 max-w-md leading-relaxed"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
          >
            We design considered interiors for Muscat homes and workplaces —
            crafted around how you actually live.
          </p>

          {/* CTA */}
          <a
            href="#contact"
            onClick={handleBooking}
            className="inline-block text-xs tracking-[0.2em] uppercase border border-bone/70 hover:border-taupe-light hover:text-taupe-light text-bone/90 px-8 py-4 rounded-full transition-all duration-400"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Book a Consultation
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 right-8 md:right-14 flex flex-col items-center gap-2 z-10"
      >
        <span
          className="text-[10px] tracking-[0.25em] uppercase text-bone/50 rotate-90 origin-center translate-x-4"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          Scroll
        </span>
        <div className="w-px h-12 bg-bone/30 mt-4" />
      </motion.div>
    </section>
  )
}
