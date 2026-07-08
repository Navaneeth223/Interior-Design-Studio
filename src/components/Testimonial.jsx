import { useFadeUp } from '../hooks/useFadeUp'

export default function Testimonial() {
  const ref = useFadeUp()

  return (
    <section className="py-28 md:py-40 px-6">
      <div
        ref={ref}
        className="max-w-3xl mx-auto text-center"
      >
        {/* Decorative mark */}
        <div
          className="text-5xl text-taupe/30 mb-6 leading-none select-none"
          style={{ fontFamily: 'var(--font-serif)' }}
          aria-hidden="true"
        >
          &ldquo;
        </div>

        <blockquote>
          <p
            className="text-[1.35rem] md:text-[1.8rem] italic leading-[1.6] text-ink mb-10"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Working with Atelier Muscat felt different from the start. They listened
            before they designed. The majlis they delivered is exactly the room I always
            imagined this house could have — calm, generous, and entirely ours.
          </p>
          <footer>
            <p
              className="text-sm tracking-[0.12em] text-ink"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}
            >
              Fatima Al-Rashdi
            </p>
            <p
              className="text-xs tracking-[0.18em] uppercase text-taupe mt-1"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
            >
              Villa Project · Al Mouj, Muscat
            </p>
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
