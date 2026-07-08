import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useFadeUp } from '../hooks/useFadeUp'

const projects = [
  {
    id: 1,
    title: 'Villa Al Mouj',
    tag: 'Villa · Al Mouj',
    size: 'large',
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80&auto=format&fit=crop',
    ],
  },
  {
    id: 2,
    title: 'Majlis Redesign',
    tag: 'Majlis · Qurum',
    size: 'small',
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=1200&q=80&auto=format&fit=crop',
    ],
  },
  {
    id: 3,
    title: 'Apartment Renovation',
    tag: 'Apartment · Madinat Sultan Qaboos',
    size: 'small',
    images: [
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1562113530-57ba467cea38?w=1200&q=80&auto=format&fit=crop',
    ],
  },
  {
    id: 4,
    title: 'Office Fit-Out',
    tag: 'Commercial · Al Khuwair',
    size: 'large',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80&auto=format&fit=crop',
    ],
  },
  {
    id: 5,
    title: 'Penthouse Styling',
    tag: 'Villa · Muscat Hills',
    size: 'small',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=1200&q=80&auto=format&fit=crop',
    ],
  },
  {
    id: 6,
    title: 'Family Home',
    tag: 'Villa · Al Khuwair',
    size: 'small',
    images: [
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=1200&q=80&auto=format&fit=crop',
    ],
  },
]

function ProjectCard({ project, onClick, index }) {
  const ref = useFadeUp(index * 80)
  const isLarge = project.size === 'large'

  return (
    <div
      ref={ref}
      className={`group cursor-pointer overflow-hidden ${
        isLarge ? 'md:col-span-2 md:row-span-2' : ''
      }`}
      onClick={() => onClick(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(project)}
      aria-label={`View ${project.title} project`}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: isLarge ? '4/3' : '3/2' }}>
        <img
          src={project.images[0]}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="pt-4 pb-6">
        <p
          className="text-[10px] tracking-[0.25em] uppercase text-taupe mb-1"
          style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
        >
          {project.tag}
        </p>
        <h3
          className="text-lg text-ink"
          style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
        >
          {project.title}
        </h3>
      </div>
    </div>
  )
}

function Lightbox({ project, onClose }) {
  const [activeImg, setActiveImg] = useState(0)

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="fixed inset-0 z-50 bg-ink/90 flex flex-col items-center justify-center px-4 md:px-10"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-bone/60 hover:text-bone transition-colors text-sm tracking-widest uppercase"
          aria-label="Close lightbox"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          Close ×
        </button>

        {/* Image */}
        <motion.div
          key={activeImg}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-4xl"
        >
          <img
            src={project.images[activeImg]}
            alt={`${project.title} — image ${activeImg + 1}`}
            className="w-full max-h-[72vh] object-contain"
          />
        </motion.div>

        {/* Thumbnails */}
        <div className="flex gap-3 mt-6">
          {project.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImg(i)}
              className={`w-16 h-12 overflow-hidden transition-opacity duration-300 ${
                i === activeImg ? 'opacity-100 ring-1 ring-taupe' : 'opacity-40 hover:opacity-70'
              }`}
              aria-label={`View image ${i + 1}`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Caption */}
        <div className="mt-5 text-center">
          <p
            className="text-[10px] tracking-[0.25em] uppercase text-taupe"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {project.tag}
          </p>
          <p
            className="text-xl text-bone mt-1"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            {project.title}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Portfolio() {
  const headRef = useFadeUp()
  const [selected, setSelected] = useState(null)

  return (
    <section id="portfolio" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className="mb-14">
          <p
            className="text-xs tracking-[0.28em] uppercase text-taupe mb-4"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
          >
            Selected Work
          </p>
          <h2
            className="text-[2rem] md:text-[2.8rem] text-ink leading-tight"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Projects across Muscat.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} onClick={setSelected} index={i} />
          ))}
        </div>
      </div>

      {selected && (
        <Lightbox project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}
