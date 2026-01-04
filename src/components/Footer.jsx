import { Link } from 'react-router-dom'
import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaInstagram, FaFacebook } from 'react-icons/fa'
import { openWhatsApp } from '../utils/whatsapp'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/testimonials', label: 'Testimonials' },
    { path: '/offers', label: 'Offers' },
    { path: '/contact', label: 'Contact' },
  ]

  return (
    <footer className="bg-charcoal border-t border-gold/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-gradient mb-4">
              PREMIUM SALON
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Your trusted destination for premium men's grooming. Experience luxury, style, and excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gold hover:text-copper transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gold hover:text-copper transition-colors">
                <FaFacebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Haircut & Styling</li>
              <li>Beard Grooming</li>
              <li>Shaving</li>
              <li>Hair Spa</li>
              <li>Facial & Skin Care</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center space-x-2">
                <FaMapMarkerAlt className="text-gold" />
                <span>123 Premium Street, City, State 12345</span>
              </li>
              <li className="flex items-center space-x-2">
                <FaPhone className="text-gold" />
                <a href="tel:+919876543210" className="hover:text-gold transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <FaWhatsapp className="text-gold" />
                <button
                  onClick={() => openWhatsApp('Hello, I would like to know more about your services.')}
                  className="hover:text-gold transition-colors text-left"
                >
                  Chat on WhatsApp
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/20 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} Premium Men's Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

