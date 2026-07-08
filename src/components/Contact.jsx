import { useState } from 'react'
import { useFadeUp } from '../hooks/useFadeUp'

const projectTypes = [
  'Villa Interior Design',
  'Majlis & Living Spaces',
  'Office & Commercial Fit-Out',
  'Apartment Renovation',
  'Restyling & Consultation',
  'Other',
]

export default function Contact() {
  const leftRef = useFadeUp(0)
  const rightRef = useFadeUp(100)

  const [form, setForm] = useState({
    name: '',
    phone: '',
    projectType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Consultation request:', form)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-ivory">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p
            className="text-xs tracking-[0.28em] uppercase text-taupe mb-4"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
          >
            Get in Touch
          </p>
          <h2
            className="text-[2rem] md:text-[2.8rem] text-ink leading-tight max-w-xl"
            style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Let&apos;s talk about your space.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left — contact info */}
          <div ref={leftRef} className="flex flex-col gap-10">
            <p
              className="text-base text-ink/65 leading-relaxed"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
            >
              Whether you have a clear brief or just a feeling you&apos;d like to
              explore, we&apos;d love to hear from you. The first conversation is always
              complimentary.
            </p>

            <div className="flex flex-col gap-6">
              <div>
                <p
                  className="text-[10px] tracking-[0.25em] uppercase text-taupe mb-1"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Phone
                </p>
                <a
                  href="tel:+96891234567"
                  className="text-sm text-ink hover:text-taupe transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
                >
                  +968 9123 4567
                </a>
              </div>
              <div>
                <p
                  className="text-[10px] tracking-[0.25em] uppercase text-taupe mb-1"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Email
                </p>
                <a
                  href="mailto:hello@ateliermuscat.com"
                  className="text-sm text-ink hover:text-taupe transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
                >
                  hello@ateliermuscat.com
                </a>
              </div>
              <div>
                <p
                  className="text-[10px] tracking-[0.25em] uppercase text-taupe mb-1"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Studio
                </p>
                <p
                  className="text-sm text-ink/65"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                >
                  Qurum Commercial District<br />
                  Muscat, Sultanate of Oman
                </p>
              </div>
              <div>
                <p
                  className="text-[10px] tracking-[0.25em] uppercase text-taupe mb-1"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Instagram
                </p>
                <a
                  href="https://instagram.com/ateliermuscat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink hover:text-taupe transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
                >
                  @ateliermuscat
                </a>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div ref={rightRef}>
            {submitted ? (
              <div className="flex flex-col justify-center h-full gap-4 py-12">
                <p
                  className="text-[10px] tracking-[0.28em] uppercase text-taupe"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Message Received
                </p>
                <p
                  className="text-[1.5rem] text-ink"
                  style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
                >
                  Thank you, {form.name.split(' ')[0]}.
                </p>
                <p
                  className="text-sm text-ink/60 leading-relaxed"
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                >
                  We&apos;ll be in touch within one business day to arrange a time to speak.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-10" noValidate>
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[10px] tracking-[0.25em] uppercase text-taupe mb-3"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    className="input-underline"
                    autoComplete="name"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[10px] tracking-[0.25em] uppercase text-taupe mb-3"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+968 ···"
                    value={form.phone}
                    onChange={handleChange}
                    className="input-underline"
                    autoComplete="tel"
                  />
                </div>

                {/* Project type */}
                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-[10px] tracking-[0.25em] uppercase text-taupe mb-3"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className="input-underline appearance-none cursor-pointer"
                    style={{ background: 'transparent' }}
                  >
                    <option value="" disabled>Select a service</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[10px] tracking-[0.25em] uppercase text-taupe mb-3"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us a little about your project…"
                    value={form.message}
                    onChange={handleChange}
                    className="input-underline resize-none"
                    style={{ borderBottom: '1px solid #B08968' }}
                  />
                </div>

                {/* Submit */}
                <div>
                  <button
                    type="submit"
                    className="text-xs tracking-[0.2em] uppercase border border-ink/40 hover:border-taupe hover:text-taupe text-ink/70 px-8 py-4 rounded-full transition-all duration-400 mt-2"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
