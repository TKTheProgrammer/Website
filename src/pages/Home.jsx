import { Link } from 'react-router-dom';
import { Calendar, Heart, Award, ArrowRight, Globe, Sparkles } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal to-sage text-ivory py-32 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Welcome to <span className="text-gold">Gracious Event Productions</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed">
            Where every occasion is treated like a masterpiece. We're a full‑service event crew 
            that loves turning ideas into unforgettable experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/booking"
              className="bg-gold text-teal px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 hover:scale-105"
            >
              Start the Conversation
            </Link>
            <Link
              to="/portfolio"
              className="bg-ivory text-teal px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 hover:scale-105"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            From intimate weddings to high‑octane corporate conferences, we handle every detail 
            with a smile, a splash of creativity, and a whole lot of "grace." Think of us as the 
            behind‑the‑scenes architects who make sure the music, lighting, décor, and logistics 
            flow together flawlessly.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Our goal? To give you peace of mind while you enjoy the moment, knowing that everything 
            is <span className="font-bold text-teal">"graciously done, every time."</span>
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-ivory py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-teal mb-16">
            Why Choose <span className="text-gold">Gracious Event Productions</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-cream p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gold rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <Sparkles className="h-8 w-8 text-ivory" />
              </div>
              <h3 className="text-2xl font-bold text-teal mb-4">Creativity & Detail</h3>
              <p className="text-gray-700 leading-relaxed">
                Every event is crafted with meticulous attention to detail and a splash of 
                creative flair that makes your occasion truly unique.
              </p>
            </div>

            <div className="bg-cream p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gold rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-ivory" />
              </div>
              <h3 className="text-2xl font-bold text-teal mb-4">Global Reach</h3>
              <p className="text-gray-700 leading-relaxed">
                Based in Zimbabwe but serving clients worldwide. From destination weddings in 
                the Maldives to product launches in Lagos, we've got you covered.
              </p>
            </div>

            <div className="bg-cream p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gold rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-ivory" />
              </div>
              <h3 className="text-2xl font-bold text-teal mb-4">Flawless Execution</h3>
              <p className="text-gray-700 leading-relaxed">
                We ensure music, lighting, décor, and logistics flow together seamlessly, 
                delivering a stress-free experience every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-teal mb-4">
            Our Services
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            From concept to the final toast, we handle every aspect of your event with expertise, 
            passion, and a collaborative spirit
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Event Planning',
              'Custom Design',
              'Wedding Coordination',
              'Corporate Events'
            ].map((service) => (
              <div
                key={service}
                className="bg-ivory p-6 rounded-lg border-2 border-gold hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-xl font-bold text-teal mb-2">{service}</h3>
                <p className="text-gray-600 text-sm">
                  Professional service tailored to your unique vision
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center text-teal font-semibold hover:text-gold transition-colors group"
            >
              Explore All Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="bg-gradient-to-r from-burgundy to-teal text-ivory py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Globe className="h-16 w-16 mx-auto mb-6 text-gold" />
          <h2 className="text-4xl font-bold mb-6">
            From Zimbabwe to the World
          </h2>
          <p className="text-xl mb-10 leading-relaxed">
            Whether you're planning a destination wedding in the Maldives or a sleek product 
            launch in Lagos, we've got the expertise, the network, and the passion to bring 
            your vision to life.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-gold text-teal px-10 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 hover:scale-105"
          >
            Let's Create Something Beautiful
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;