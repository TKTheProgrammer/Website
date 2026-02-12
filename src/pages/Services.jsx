import { Calendar, Award, Sparkles, Briefcase } from 'lucide-react'

const Services = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-burgundy to-teal text-ivory py-28 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-gold">Services</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Creative vision meets flawless execution.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Calendar,
              title: 'Event Planning & Coordination',
              text: 'End-to-end planning, logistics, and on-day management.',
            },
            {
              icon: Sparkles,
              title: 'Design & Styling',
              text: 'Custom décor, floral styling, and visual storytelling.',
            },
            {
              icon: Briefcase,
              title: 'Corporate Events',
              text: 'Conferences, launches, and team-building experiences.',
            },
            {
              icon: Award,
              title: 'Weddings & Special Events',
              text: 'From concept sketches to seamless day-of timelines.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-ivory p-8 rounded-lg border-2 border-gold hover:shadow-xl transition"
            >
              <Icon className="h-10 w-10 text-gold mb-4" />
              <h3 className="text-2xl font-bold text-teal mb-3">{title}</h3>
              <p className="text-gray-700 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Services
