import { useFadeUp } from '../hooks/useFadeUp'

const steps = [
  {
    num: '01',
    title: 'Consultation',
    desc: 'We meet at your space — or over a call — to understand your life, your brief, and your timeline.',
  },
  {
    num: '02',
    title: 'Concept & Moodboard',
    desc: 'A curated direction: spatial layouts, material palettes, and a moodboard that captures the feeling of the finished space.',
  },
  {
    num: '03',
    title: '3D Visualisation',
    desc: 'Photorealistic renders so you can see exactly what your rooms will look like before a single item is ordered.',
  },
  {
    num: '04',
    title: 'Execution',
    desc: 'We oversee procurement, contractors, and on-site fit-out — managing every detail so you don\'t have to.',
  },
  {
    num: '05',
    title: 'Handover',
    desc: 'A final walkthrough of your completed space, fully styled and ready for you to move into.',
  },
]

function Step({ step, index, total }) {
  const ref = useFadeUp(index * 100)
  return (
    <div
      ref={ref}
      className="flex flex-col md:flex-row md:flex-col items-start md:items-start gap-4 md:gap-6 relative"
    >
      {/* Connector line (desktop only) */}
      {index < total - 1 && (
        <div className="hidden md:block absolute top-5 left-0 right-0 h-px bg-ink/15 z-0" style={{ left: '50%', width: 'calc(100% - 40px)' }} />
      )}

      {/* Circle + number */}
      <div className="relative z-10 flex items-center gap-3 md:flex-col md:gap-2">
        <div className="w-9 h-9 rounded-full border border-taupe flex items-center justify-center shrink-0">
          <span
            className="text-[10px] tracking-[0.15em] text-taupe"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}
          >
            {step.num}
          </span>
        </div>
        {/* Mobile vertical connector */}
        {index < total - 1 && (
          <div className="md:hidden w-px h-8 bg-ink/15 ml-4 mt-1" />
        )}
      </div>

      {/* Text */}
      <div className="pb-8 md:pb-0">
        <h3
          className="text-base md:text-lg text-ink mb-2"
          style={{ fontFamily: 'var(--font-serif)', fontWeight: 500 }}
        >
          {step.title}
        </h3>
        <p
          className="text-sm text-ink/55 leading-relaxed"
          style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
        >
          {step.desc}
        </p>
      </div>
    </div>
  )
}

export default function Process() {
  const headRef = useFadeUp()

  return (
    <section id="process" className="py-24 md:py-32 px-6 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className="mb-16">
          <p
            className="text-xs tracking-[0.28em] uppercase text-taupe mb-4"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
          >
            Our Process
          </p>
          <h2
            className="text-[2rem] md:text-[2.8rem] text-ink leading-tight max-w-lg"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            From first meeting to final reveal.
          </h2>
        </div>

        {/* Desktop: horizontal / Mobile: vertical */}
        <div className="relative">
          {/* Desktop connector line */}
          <div className="hidden md:block absolute top-[18px] left-[18px] right-[18px] h-px bg-ink/12" />

          <div className="flex flex-col md:grid md:grid-cols-5 md:gap-8">
            {steps.map((step, i) => (
              <Step key={step.num} step={step} index={i} total={steps.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
