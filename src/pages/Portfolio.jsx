import { FileText, Lightbulb, CheckCircle, Users, Award, Target } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'Luxury Wedding in Maldives',
      type: 'Wedding',
      challenge: 'Coordinating a destination wedding across multiple time zones with 150 international guests',
      solution: 'Developed comprehensive travel packages, local vendor partnerships, and detailed itineraries',
      feedback: '"The team made our dream destination wedding flawless. Every detail was perfect!"',
      highlights: ['Beachside ceremony', 'Multi-day celebrations', 'Local cuisine fusion', 'Cultural entertainment'],
    },
    {
      title: 'Corporate Product Launch - Lagos',
      type: 'Corporate',
      challenge: 'Creating a high-impact launch event for a tech brand entering the African market',
      solution: 'Integrated cutting-edge technology displays, influencer partnerships, and immersive brand experiences',
      feedback: '"Gracious Event Productions understood our brand vision and delivered beyond expectations."',
      highlights: ['Interactive demos', 'Live streaming', 'VIP networking lounge', 'Brand activation zones'],
    },
    {
      title: 'Golden Anniversary Celebration',
      type: 'Special Event',
      challenge: 'Honoring 50 years of marriage with an elegant, multi-generational celebration',
      solution: 'Created a nostalgic journey through decades with themed décor, memory displays, and personalized touches',
      feedback: '"They captured our family story beautifully. It was a night we\'ll treasure forever."',
      highlights: ['Memory timeline display', 'Family photo exhibition', 'Live band', 'Custom video tribute'],
    },
    {
      title: 'International Conference - Victoria Falls',
      type: 'Corporate',
      challenge: 'Managing a 3-day conference for 500 delegates with complex logistics',
      solution: 'Coordinated accommodation, transportation, breakout sessions, and team-building activities',
      feedback: '"Seamless execution from start to finish. Their attention to detail is unmatched."',
      highlights: ['Multi-stage setup', 'Simultaneous translation', 'Adventure excursions', 'Gala dinner'],
    },
    {
      title: 'Garden Wedding in Harare',
      type: 'Wedding',
      challenge: 'Transforming an outdoor venue into a romantic garden paradise during rainy season',
      solution: 'Weather contingency planning, elegant tent structures, and lush floral installations',
      feedback: '"They made the impossible possible and created our perfect day."',
      highlights: ['Custom floral archway', 'Fairy light canopy', 'Farm-to-table menu', 'Live acoustic music'],
    },
    {
      title: 'Milestone Birthday Gala',
      type: 'Special Event',
      challenge: 'Planning a sophisticated 50th birthday celebration with international guest list',
      solution: 'Curated entertainment, luxury venue transformation, and personalized guest experiences',
      feedback: '"An unforgettable night that celebrated life in the most beautiful way."',
      highlights: ['Jazz ensemble', 'Wine pairing dinner', 'Photo booth lounge', 'Surprise entertainment'],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-teal to-sage text-ivory py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Our Portfolio</h1>
          <p className="text-xl leading-relaxed">
            A curated selection of our most impactful projects
          </p>
        </div>
      </section>

      {/* Description */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-700 text-lg leading-relaxed">
            From concept sketches to final execution shots, you'll see how we transform ideas 
            into reality. Each case study highlights the challenges we faced, the creative 
            solutions we implemented, and the client's feedback. This section demonstrates our 
            versatility across industries and event types, reinforcing why we're trusted to 
            deliver excellence on any scale.
          </p>
        </div>
      </section>

      {/* Portfolio Items */}
      <section className="py-12 px-4 pb-20">
        <div className="max-w-6xl mx-auto space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 bg-ivory rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300`}
            >
              {/* Image Placeholder */}
              <div className="lg:w-1/2 bg-gradient-to-br from-teal via-sage to-gold min-h-[300px] flex items-center justify-center relative">
                <div className="text-ivory text-center z-10">
                  {project.type === 'Wedding' && <Award className="h-16 w-16 mx-auto mb-4" />}
                  {project.type === 'Corporate' && <Target className="h-16 w-16 mx-auto mb-4" />}
                  {project.type === 'Special Event' && <Users className="h-16 w-16 mx-auto mb-4" />}
                  <p className="text-sm font-semibold">{project.type}</p>
                </div>
              </div>

              {/* Content */}
              <div className="lg:w-1/2 p-8">
                <div className="inline-block bg-gold text-ivory px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  {project.type}
                </div>
                <h2 className="text-3xl font-bold text-teal mb-6">{project.title}</h2>

                {/* Challenge */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="h-5 w-5 text-gold" />
                    <h3 className="text-lg font-bold text-teal">The Challenge</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{project.challenge}</p>
                </div>

                {/* Solution */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-gold" />
                    <h3 className="text-lg font-bold text-teal">Our Solution</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{project.solution}</p>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-teal mb-3">Project Highlights</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <span className="w-2 h-2 bg-gold rounded-full mr-2"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Feedback */}
                <div className="bg-cream p-4 rounded-lg border-l-4 border-gold">
                  <p className="text-gray-700 italic leading-relaxed">{project.feedback}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Summary */}
      <section className="bg-ivory py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <FileText className="h-16 w-16 mx-auto mb-6 text-gold" />
          <h2 className="text-4xl font-bold text-teal mb-6">Trusted Excellence</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            This portfolio demonstrates our versatility across industries and event types, 
            reinforcing why we're trusted to deliver excellence on any scale. From intimate 
            weddings to large corporate conferences, we bring the same dedication and expertise 
            to every project.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            <div>
              <div className="text-4xl font-bold text-gold mb-2">200+</div>
              <div className="text-gray-600">Events Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gold mb-2">15+</div>
              <div className="text-gray-600">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gold mb-2">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gold mb-2">100%</div>
              <div className="text-gray-600">Dedication</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;