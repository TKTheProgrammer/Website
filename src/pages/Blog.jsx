import { BookOpen, Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const blogPosts = [
    {
      title: 'Top 10 Wedding Trends for 2025',
      date: 'January 15, 2025',
      author: 'Gracious Team',
      excerpt: 'Discover the latest trends shaping weddings this year, from sustainable celebrations to intimate micro-weddings.',
      category: 'Wedding Trends',
    },
    {
      title: 'Behind the Scenes: Corporate Event Success',
      date: 'January 10, 2025',
      author: 'Event Coordinator',
      excerpt: 'Take a peek behind the curtain as we share our process for planning a seamless corporate conference.',
      category: 'Corporate Events',
    },
    {
      title: 'Budgeting Hacks for Your Dream Event',
      date: 'January 5, 2025',
      author: 'Planning Expert',
      excerpt: 'Smart strategies to maximize your event budget without compromising on quality or style.',
      category: 'Planning Tips',
    },
    {
      title: 'Venue Sourcing: Finding Your Perfect Space',
      date: 'December 28, 2024',
      author: 'Venue Specialist',
      excerpt: 'Essential tips for selecting the ideal venue that matches your vision and accommodates your guests.',
      category: 'Venue Selection',
    },
    {
      title: 'Décor Ideas That Wow Your Guests',
      date: 'December 20, 2024',
      author: 'Design Team',
      excerpt: 'Creative décor concepts that transform ordinary spaces into extraordinary experiences.',
      category: 'Design & Décor',
    },
    {
      title: 'Vendor Management Made Easy',
      date: 'December 15, 2024',
      author: 'Coordination Team',
      excerpt: 'How to coordinate multiple vendors seamlessly for a stress-free event experience.',
      category: 'Planning Tips',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-teal to-sage text-ivory py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Our Blog</h1>
          <p className="text-xl leading-relaxed">
            Your hub for insights, inspiration, and industry news
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <BookOpen className="h-12 w-12 mx-auto mb-4 text-gold" />
          <p className="text-gray-700 text-lg leading-relaxed">
            Expect posts that dive into the latest event trends, share behind‑the‑scenes stories 
            from our latest shoots, and offer practical tips for planning your own celebration. 
            We'll cover everything from venue sourcing and décor ideas to budgeting hacks and 
            vendor management. Stay tuned for regular updates that keep you informed and motivated 
            as you plan your next unforgettable event.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="bg-ivory rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image Placeholder */}
                <div className="bg-gradient-to-br from-teal via-sage to-gold h-48 flex items-center justify-center">
                  <BookOpen className="h-16 w-16 text-ivory/50" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="inline-block bg-gold/20 text-gold px-3 py-1 rounded-full text-xs font-semibold mb-3">
                    {post.category}
                  </div>
                  
                  <h2 className="text-xl font-bold text-teal mb-3 hover:text-gold transition-colors cursor-pointer">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <button className="text-teal font-semibold text-sm hover:text-gold transition-colors inline-flex items-center group">
                    Read More
                    <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Covered */}
      <section className="bg-ivory py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-teal mb-12">
            Topics We Cover
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'Event Trends',
              'Venue Sourcing',
              'Décor Ideas',
              'Budgeting Tips',
              'Vendor Management',
              'Behind-the-Scenes',
              'Planning Guides',
              'Industry Insights',
            ].map((topic, index) => (
              <div
                key={index}
                className="bg-cream p-4 rounded-lg text-center hover:bg-gold hover:text-ivory transition-all duration-300 cursor-pointer"
              >
                <p className="font-semibold">{topic}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-teal to-sage text-ivory rounded-2xl p-12">
          <h2 className="text-4xl font-bold mb-6">Stay Inspired</h2>
          <p className="text-xl mb-8 leading-relaxed">
            Get the latest event planning tips, trends, and inspiration delivered to your inbox
          </p>
          <Link
            to="/contact"
            className="inline-block bg-gold text-teal px-10 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 hover:scale-105"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Blog;