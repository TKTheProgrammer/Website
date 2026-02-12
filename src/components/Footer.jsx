import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, X } from 'lucide-react';


const Footer = () => {
  return (
    <footer className="bg-teal text-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-gold mb-4">Gracious Events</h3>
            <p className="text-sm leading-relaxed">
              Creating unforgettable moments and bringing your dream events to life with 
              elegance, creativity, and meticulous attention to detail.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-gold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-sm hover:text-gold transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-sm hover:text-gold transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-sm hover:text-gold transition-colors">
                  Book Now
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-gold transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-gold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-sm">+263 774 30 2123</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-sm">info@gracieuseventproductions.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-sm">123 Event Plaza, Suite 100<br />Harare, HRE 0002</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a
                href="#"
                aria-label="Facebook"
                className="text-[#1877F2] hover:opacity-80 transition-opacity"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-pink-500 hover:text-purple-500 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                className="text-black hover:opacity-80 transition-opacity"
              >
                <X className="h-5 w-5" />
              </a>

            </div>
          </div>
        </div>

        <div className="border-t border-gold/30 mt-8 pt-8 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Gracious Events. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;