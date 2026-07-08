import { useFadeUp } from '../hooks/useFadeUp'

export default function Philosophy() {
  const ref = useFadeUp()

  return (
    <section id="about" className="py-24 md:py-36 px-6">
      <div className="max-w-3xl mx-auto" ref={ref}>
        <p
          className="text-xs tracking-[0.28em] uppercase text-taupe mb-8"
          style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
        >
          Our Philosophy
        </p>
        <p
          className="text-[1.45rem] md:text-[1.85rem] leading-[1.55] text-ink"
          style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
        >
          We believe a well-designed space is never about decoration alone — it&apos;s
          about proportion, light, and an honest understanding of how a family or
          team moves through their day. Our work begins with listening, and ends only
          when a room feels inevitable.
        </p>
        <hr className="hairline mt-14" />
      </div>
    </section>
  )
}
