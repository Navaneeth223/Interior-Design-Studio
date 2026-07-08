import { useFadeUp } from '../hooks/useFadeUp'

const services = [
  {
    num: '01',
    title: 'Villa Interiors',
    desc: 'Complete interior design for private villas — from spatial planning and material palettes to furniture specification and final styling.',
  },
  {
    num: '02',
    title: 'Majlis & Living Spaces',
    desc: 'Considered design for the heart of the Omani home. Rooted in tradition, resolved with a contemporary hand.',
  },
  {
    num: '03',
    title: 'Office & Commercial Fit-Outs',
    desc: 'Workplaces that reflect a brand\'s character without sacrificing the comfort and focus that good work requires.',
  },
  {
    num: '04',
    title: 'Renovation & Restyling',
    desc: 'Selective interventions that transform what you have — reordering, refinishing, and restyling with minimal disruption.',
  },
]

function ServiceRow({ service, index }) {
  const ref = useFadeUp(index * 80)
  return (
    <div
      ref={ref}
      className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-12 py-10 border-b border-ink/10 last:border-b-0"
    >
      <span
        className="text-xs tracking-[0.22em] text-taupe shrink-0 pt-1"
        style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
      >
        {service.num}
      </span>
      <div className="flex-1">
        <h3
          className="text-[1.35rem] md:text-[1.6rem] text-ink mb-3 group-hover:text-taupe transition-colors duration-300"
          style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
        >
          {service.title}
        </h3>
        <p
          className="text-sm md:text-base text-ink/60 leading-relaxed max-w-xl"
          style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
        >
          {service.desc}
        </p>
      </div>
      <span className="hidden md:block text-taupe/30 group-hover:text-taupe/60 transition-colors duration-300 pt-1 text-lg">
        →
      </span>
    </div>
  )
}

export default function Services() {
  const headRef = useFadeUp()

  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-ivory">
      <div className="max-w-5xl mx-auto">
        <div ref={headRef} className="mb-14">
          <p
            className="text-xs tracking-[0.28em] uppercase text-taupe mb-4"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
          >
            What We Do
          </p>
          <h2
            className="text-[2rem] md:text-[2.8rem] text-ink leading-tight max-w-lg"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Every project, a considered act of design.
          </h2>
        </div>

        <div>
          {services.map((s, i) => (
            <ServiceRow key={s.num} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
