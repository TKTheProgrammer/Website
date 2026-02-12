import { Mail, Calendar } from 'lucide-react'

const Booking = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-teal to-burgundy text-ivory py-28 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Book Your <span className="text-gold">Event</span>
        </h1>
        <p className="text-xl max-w-3xl mx-auto">
          Let’s turn your vision into an unforgettable experience.
        </p>
      </section>

      {/* Booking Info */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto bg-ivory p-10 rounded-lg shadow-xl text-center space-y-6">
          <Calendar className="h-14 w-14 text-gold mx-auto" />

          <p className="text-lg text-gray-700 leading-relaxed">
            Send us a brief overview of your event, preferred dates, and budget range.
            Our team will respond within <strong>24 hours</strong>.
          </p>

          <a
            href="mailto:info@gracieuseventproductions.com"
            className="inline-flex items-center justify-center bg-gold text-teal px-8 py-4 rounded-lg font-semibold text-lg hover:scale-105 transition"
          >
            <Mail className="mr-2 h-5 w-5" />
            info@gracieuseventproductions.com
          </a>

          <p className="text-sm text-gray-500">
            Virtual consultations available for international clients.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Booking
