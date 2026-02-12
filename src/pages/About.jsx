import { Sparkles, Globe, Heart } from 'lucide-react'
import founder1 from '../assets/Founder/1.jpeg'
import founder2 from '../assets/Founder/2.jpeg'
import founder3 from '../assets/Founder/WhatsApp Image 2025-12-17 at 11.01.18.jpeg'

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal to-sage text-ivory py-28 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-gold">Gracious Event Productions</span>
          </h1>
          <p className="text-xl leading-relaxed max-w-3xl mx-auto">
            A boutique event agency crafting unforgettable experiences across the globe.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-gray-700 space-y-6 text-lg leading-relaxed">
          <p>
            Gracious Event Productions is dedicated to crafting exceptional events worldwide.
            We specialize in weddings, corporate functions, and bespoke celebrations,
            offering end-to-end planning, coordination, and design.
          </p>

          <p>
            Our team blends years of industry experience with a fresh, collaborative spirit.
            Every client receives personalized attention, meticulous planning, and flawless
            execution built on trust and creativity.
          </p>

          <p>
            Based in Zimbabwe and serving clients across continents, we bring local insight
            to any global setting—always delivering seamless, stress-free events that leave
            lasting impressions.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-cream to-ivory">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-teal mb-4">
            Meet Our <span className="text-gold">Founder</span>
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-12"></div>

          <div className="max-w-5xl mx-auto">
            <h3 className="text-3xl font-bold text-teal mb-6">Ryan Takudzwa Matsika</h3>
            
            <img
              src={founder1}
              alt="Ryan Takudzwa Matsika"
              className="float-left mr-8 mb-6 w-80 h-auto rounded-lg shadow-lg"
            />
            
            <div className="text-lg text-gray-700 leading-relaxed space-y-6">
              <p>
                Ryan Takudzwa Matsika is the proud founder and visionary behind Gracious Event Productions. 
                As a dynamic entrepreneur, Ryan brings a passion for curating elegant events that celebrate 
                love, empower individuals, and create unforgettable experiences.
              </p>
              <p>
                Certified by the South Africa School of Weddings and Events, he combines extensive 
                event‑planning expertise with sharp business acumen to position Gracious Event Productions 
                as a premier brand recognized for flawless execution and a personal touch.
              </p>
              <p>
                Beyond the boardroom, Ryan is deeply committed to self‑development, youth empowerment, 
                and professional growth, constantly seeking ways to uplift others. As a son, brother, 
                friend, and avid golfer, he infuses every project with warmth, authenticity, and 
                relentless energy.
              </p>
              <p className="font-semibold text-teal italic">
                His mission is simple: to celebrate life's special moments with grace, excellence, 
                and a whole lot of heart.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-ivory py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: Sparkles, title: 'Creativity', text: 'Inspired designs tailored to your vision.' },
            { icon: Heart, title: 'Care', text: 'Every detail handled with passion and precision.' },
            { icon: Globe, title: 'Global Expertise', text: 'Local insight with worldwide reach.' },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-cream p-8 rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <Icon className="h-10 w-10 text-gold mb-4" />
              <h3 className="text-2xl font-bold text-teal mb-2">{title}</h3>
              <p className="text-gray-700">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About