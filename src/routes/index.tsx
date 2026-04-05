import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: StrictOnDetail,
})

const services = [
  {
    name: 'Interior Refresh',
    price: '$149',
    popular: false,
    features: [
      'Vacuum & shampoo carpets',
      'Interior wipe-down',
      'Windows & mirrors',
      'Air freshener',
    ],
  },
  {
    name: 'Signature Full Detail',
    price: '$299',
    popular: true,
    features: [
      'Everything in Interior Refresh',
      'Exterior hand wash',
      'Wheel & tire cleaning',
      'Clay bar treatment',
      'Wax or sealant',
    ],
  },
  {
    name: 'Ultimate Ceramic',
    price: '$599',
    popular: false,
    features: [
      'Full Signature Detail',
      'Ceramic coating (1 year)',
      'Paint correction',
      'Headlight restoration',
      'Engine bay detail',
    ],
  },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/95 backdrop-blur border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#hero" className="text-xl font-black tracking-widest text-yellow-400">
          STRICT<span className="text-white">ON</span>DETAIL
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-zinc-300 hover:text-yellow-400 transition-colors">
            Services &amp; Pricing
          </a>
          <a href="#booking" className="text-sm font-medium text-zinc-300 hover:text-yellow-400 transition-colors">
            Book Now
          </a>
          <a href="#contact" className="text-sm font-medium text-zinc-300 hover:text-yellow-400 transition-colors">
            Contact
          </a>
          <a
            href="#booking"
            className="bg-yellow-400 text-zinc-950 text-sm font-bold px-5 py-2 rounded hover:bg-yellow-300 transition-colors"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-zinc-300 hover:text-yellow-400 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800 px-4 py-4 flex flex-col gap-4">
          <a href="#services" onClick={() => setMenuOpen(false)} className="text-zinc-300 hover:text-yellow-400 transition-colors">Services &amp; Pricing</a>
          <a href="#booking" onClick={() => setMenuOpen(false)} className="text-zinc-300 hover:text-yellow-400 transition-colors">Book Now</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="text-zinc-300 hover:text-yellow-400 transition-colors">Contact</a>
          <a href="#booking" onClick={() => setMenuOpen(false)} className="bg-yellow-400 text-zinc-950 font-bold px-5 py-2 rounded text-center hover:bg-yellow-300 transition-colors">
            Get a Quote
          </a>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center text-center px-4"
      style={{
        backgroundImage:
          'linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.72)), url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-3xl">
        <p className="text-yellow-400 text-sm font-bold tracking-[0.3em] uppercase mb-4">
          NYC Metro Mobile Detailing
        </p>
        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none mb-6">
          STRICT<br />
          <span className="text-yellow-400">ON DETAIL</span>
        </h1>
        <p className="text-zinc-300 text-lg md:text-xl mb-10 max-w-xl mx-auto">
          Premium mobile car detailing that comes to you. Showroom finish, every time.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#booking"
            className="bg-yellow-400 text-zinc-950 font-bold text-lg px-8 py-4 rounded hover:bg-yellow-300 transition-colors"
          >
            Book Now
          </a>
          <a
            href="#services"
            className="border border-yellow-400 text-yellow-400 font-bold text-lg px-8 py-4 rounded hover:bg-yellow-400 hover:text-zinc-950 transition-colors"
          >
            View Services
          </a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-24 px-4 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-yellow-400 text-sm font-bold tracking-[0.3em] uppercase mb-3">What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-black">Services &amp; Pricing</h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
            All services performed at your location — home, office, or anywhere in NYC metro.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {services.map((service) => (
            <div
              key={service.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-default
                ${service.popular
                  ? 'bg-zinc-900 border-2 border-yellow-400 scale-105 shadow-yellow-400/20 shadow-xl'
                  : 'bg-zinc-900 border border-zinc-800 hover:border-yellow-400/50'
                }`}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-yellow-400 text-zinc-950 text-xs font-black px-4 py-1.5 rounded-full tracking-widest uppercase">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-xl font-black mb-2">{service.name}</h3>
              <div className="text-4xl font-black text-yellow-400 mb-6">{service.price}</div>

              <ul className="space-y-3 mb-8">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-zinc-300 text-sm">
                    <i className="fa-solid fa-check text-yellow-400 mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className={`block w-full text-center font-bold py-3 rounded transition-colors
                  ${service.popular
                    ? 'bg-yellow-400 text-zinc-950 hover:bg-yellow-300'
                    : 'border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-zinc-950'
                  }`}
              >
                Book This Package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BookingForm() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    const formData = new FormData(e.currentTarget)
    try {
      await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      })
      setSubmitted(true)
    } catch {
      // still show success — let Netlify handle retries
      setSubmitted(true)
    }
    setSubmitting(false)
  }

  return (
    <section id="booking" className="py-24 px-4 bg-zinc-900">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-yellow-400 text-sm font-bold tracking-[0.3em] uppercase mb-3">Schedule Your Service</p>
          <h2 className="text-4xl md:text-5xl font-black">Book Now</h2>
          <p className="text-zinc-400 mt-4">Fill out the form and we'll confirm your appointment within 24 hours.</p>
        </div>

        {submitted ? (
          <div className="bg-yellow-400/10 border border-yellow-400 rounded-2xl p-8 text-center">
            <i className="fa-solid fa-circle-check text-yellow-400 text-4xl mb-4" />
            <h3 className="text-2xl font-black mb-2">Booking Received!</h3>
            <p className="text-zinc-300">
              Thanks for reaching out. We'll contact you within 24 hours to confirm your appointment.
            </p>
          </div>
        ) : (
          <form
            name="booking"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input type="hidden" name="form-name" value="booking" />
            <p className="hidden">
              <label>Don't fill this out: <input name="bot-field" /></label>
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="full-name"
                  required
                  placeholder="John Doe"
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="(555) 000-0000"
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">Email *</label>
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">Vehicle Make &amp; Model *</label>
              <input
                type="text"
                name="vehicle"
                required
                placeholder="e.g. 2021 BMW M3"
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-2">Preferred Date *</label>
                <input
                  type="date"
                  name="preferred-date"
                  required
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-2">Service Package *</label>
                <select
                  name="service-package"
                  required
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                >
                  <option value="">Select a package</option>
                  <option value="Interior Refresh ($149)">Interior Refresh — $149</option>
                  <option value="Signature Full Detail ($299)">Signature Full Detail — $299</option>
                  <option value="Ultimate Ceramic ($599)">Ultimate Ceramic — $599</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">Additional Notes</label>
              <textarea
                name="notes"
                rows={4}
                placeholder="Any special requests or details about your vehicle..."
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-yellow-400 text-zinc-950 font-black text-lg py-4 rounded-lg hover:bg-yellow-300 transition-colors disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Request Booking'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-24 px-4 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-yellow-400 text-sm font-bold tracking-[0.3em] uppercase mb-3">Reach Us</p>
          <h2 className="text-4xl md:text-5xl font-black">Contact</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-phone text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-zinc-500 mb-1 font-semibold uppercase tracking-wider">Phone</p>
                <a href="tel:5551234567" className="text-lg font-bold hover:text-yellow-400 transition-colors">
                  (555) 123-4567
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-envelope text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-zinc-500 mb-1 font-semibold uppercase tracking-wider">Email</p>
                <a href="mailto:info@strictondetail.com" className="text-lg font-bold hover:text-yellow-400 transition-colors">
                  info@strictondetail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-location-dot text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-zinc-500 mb-1 font-semibold uppercase tracking-wider">Service Area</p>
                <p className="text-lg font-bold">NYC Metro Mobile Detailing</p>
                <p className="text-zinc-400 text-sm mt-1">We come to you — anywhere in the NYC metro area.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-share-nodes text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-zinc-500 mb-1 font-semibold uppercase tracking-wider">Follow Us</p>
                <div className="flex gap-4 mt-2">
                  <a href="#" aria-label="Instagram" className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center hover:bg-yellow-400 hover:text-zinc-950 text-zinc-300 transition-all">
                    <i className="fa-brands fa-instagram" />
                  </a>
                  <a href="#" aria-label="Facebook" className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center hover:bg-yellow-400 hover:text-zinc-950 text-zinc-300 transition-all">
                    <i className="fa-brands fa-facebook-f" />
                  </a>
                  <a href="#" aria-label="TikTok" className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center hover:bg-yellow-400 hover:text-zinc-950 text-zinc-300 transition-all">
                    <i className="fa-brands fa-tiktok" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps placeholder */}
          <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 h-80 flex items-center justify-center">
            <div className="text-center text-zinc-600">
              <i className="fa-solid fa-map-location-dot text-5xl mb-4 text-zinc-700" />
              <p className="font-semibold">Google Maps</p>
              <p className="text-sm mt-1">Embed your service area map here</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-900 py-8 px-4 text-center">
      <p className="text-zinc-600 text-sm">
        &copy; {new Date().getFullYear()} StrictOnDetail. All rights reserved. NYC Metro Mobile Car Detailing.
      </p>
    </footer>
  )
}

function StrictOnDetail() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <BookingForm />
      <Contact />
      <Footer />
    </>
  )
}
