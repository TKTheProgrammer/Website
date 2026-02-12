import { useState } from 'react';
import { Mail, Send, CheckCircle, MessageCircle, Heart, Users } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 5000);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-teal to-sage text-ivory py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl leading-relaxed">
            Got questions, ideas, or just want to say hello? We'd love to hear from you
          </p>
        </div>
      </section>

      {/* Main Contact Info */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-ivory rounded-lg shadow-xl p-8 md:p-12 text-center mb-12">
            <Mail className="h-16 w-16 mx-auto mb-6 text-gold" />
            <h2 className="text-3xl font-bold text-teal mb-4">
              Let's Start the Conversation
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Reach out via email and we'll respond promptly. Whether it's about a potential 
              partnership, a collaboration, or just a friendly chat about the latest event trends, 
              we're here to connect.
            </p>
            <a 
              href="mailto:info@gracieuseventproductions.com"
              className="inline-block bg-gold text-ivory px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 hover:scale-105"
            >
              info@gracieuseventproductions.com
            </a>
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Contact Form */}
            <div>
              {!submitted ? (
                <div className="bg-cream rounded-lg shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-teal mb-6">Send a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-teal font-semibold mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-sage/30 rounded-lg focus:outline-none focus:border-gold transition-colors"
                        placeholder="Your name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-teal font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-sage/30 rounded-lg focus:outline-none focus:border-gold transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-teal font-semibold mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-sage/30 rounded-lg focus:outline-none focus:border-gold transition-colors"
                        placeholder="What's this about?"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-teal font-semibold mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full px-4 py-3 border-2 border-sage/30 rounded-lg focus:outline-none focus:border-gold transition-colors resize-none"
                        placeholder="Your message here..."
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-gold text-ivory px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <Send className="h-5 w-5" />
                      Send Message
                    </button>
                  </form>
                </div>
              ) : (
                <div className="bg-cream rounded-lg shadow-lg p-12 text-center">
                  <div className="flex items-center justify-center mb-6">
                    <div className="bg-gold rounded-full p-4">
                      <CheckCircle className="h-12 w-12 text-ivory" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-teal mb-4">Message Sent!</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Thank you for reaching out. We'll get back to you promptly.
                  </p>
                </div>
              )}
            </div>

            {/* Why Connect */}
            <div className="space-y-6">
              <div className="bg-ivory rounded-lg p-6 shadow-lg">
                <MessageCircle className="h-10 w-10 text-gold mb-4" />
                <h3 className="text-xl font-bold text-teal mb-3">Event Inquiries</h3>
                <p className="text-gray-700 leading-relaxed">
                  Planning an event? Get in touch to discuss how we can bring your vision 
                  to life with our full-service event planning.
                </p>
              </div>

              <div className="bg-ivory rounded-lg p-6 shadow-lg">
                <Users className="h-10 w-10 text-gold mb-4" />
                <h3 className="text-xl font-bold text-teal mb-3">Partnerships</h3>
                <p className="text-gray-700 leading-relaxed">
                  We love connecting with fellow creatives and industry peers. Let's explore 
                  collaboration opportunities together.
                </p>
              </div>

              <div className="bg-ivory rounded-lg p-6 shadow-lg">
                <Heart className="h-10 w-10 text-gold mb-4" />
                <h3 className="text-xl font-bold text-teal mb-3">Just Say Hello</h3>
                <p className="text-gray-700 leading-relaxed">
                  Want to chat about the latest event trends or share ideas? We're always 
                  happy to connect with passionate people.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="bg-ivory py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-teal mb-12">
            We're Here to Help
          </h2>
          <div className="bg-cream rounded-lg p-8 text-center">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Whether you're looking for event planning services, want to discuss a potential 
              partnership, or simply want to learn more about what we do, we're just an email away.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We welcome all inquiries and promise to respond promptly to every message. 
              Let's create something beautiful together!
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-burgundy to-teal text-ivory py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 leading-relaxed">
            From concept to execution, we're here to make your event extraordinary
          </p>
          <a
            href="mailto:info@gracieuseventproductions.com"
            className="inline-block bg-gold text-teal px-10 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 hover:scale-105"
          >
            Email Us Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;