import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaEnvelope, FaClock } from 'react-icons/fa'
import emailjs from '@emailjs/browser'
import { openWhatsApp } from '../utils/whatsapp'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // EmailJS configuration
    // Note: Replace these with your actual EmailJS credentials
    const serviceId = 'YOUR_SERVICE_ID'
    const templateId = 'YOUR_TEMPLATE_ID'
    const publicKey = 'YOUR_PUBLIC_KEY'

    try {
      // If EmailJS is configured, use it
      if (serviceId !== 'YOUR_SERVICE_ID') {
        await emailjs.send(serviceId, templateId, formData, publicKey)
        setSubmitStatus({ type: 'success', message: 'Message sent successfully!' })
        setFormData({ name: '', email: '', phone: '', message: '' })
      } else {
        // Fallback: redirect to WhatsApp
        const message = `Hello, I would like to contact you.\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`
        openWhatsApp(message)
        setSubmitStatus({ type: 'info', message: 'Redirecting to WhatsApp...' })
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Failed to send message. Please try WhatsApp.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      content: '123 Premium Street, City, State 12345',
      link: null,
    },
    {
      icon: <FaPhone />,
      title: 'Phone',
      content: '+91 98765 43210',
      link: 'tel:+919876543210',
    },
    {
      icon: <FaWhatsapp />,
      title: 'WhatsApp',
      content: 'Chat with us',
      link: () => openWhatsApp('Hello, I would like to know more.'),
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      content: 'info@premiumsalon.com',
      link: 'mailto:info@premiumsalon.com',
    },
    {
      icon: <FaClock />,
      title: 'Working Hours',
      content: 'Mon - Sat: 9:00 AM - 8:00 PM\nSun: 10:00 AM - 6:00 PM',
      link: null,
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-matte-black via-charcoal to-matte-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-6xl md:text-7xl font-heading font-bold text-gradient mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-gray-300 font-body">
              Get in touch with us. We're here to help!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-matte-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-heading font-bold text-gradient mb-8">
                Get in Touch
              </h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="text-gold text-2xl mt-1">{info.icon}</div>
                    <div>
                      <h3 className="text-gold font-semibold mb-1">{info.title}</h3>
                      {info.link ? (
                        typeof info.link === 'function' ? (
                          <button
                            onClick={info.link}
                            className="text-gray-300 hover:text-gold transition-colors text-left whitespace-pre-line"
                          >
                            {info.content}
                          </button>
                        ) : (
                          <a
                            href={info.link}
                            className="text-gray-300 hover:text-gold transition-colors whitespace-pre-line"
                          >
                            {info.content}
                          </a>
                        )
                      ) : (
                        <p className="text-gray-300 whitespace-pre-line">{info.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Google Maps Embed */}
              <div className="mt-8 rounded-lg overflow-hidden luxury-shadow">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.1234567890123!2d77.12345678901234!3d28.123456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDA3JzI0LjQiTiA3N8KwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                ></iframe>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-charcoal rounded-lg luxury-shadow p-8">
                <h2 className="text-4xl font-heading font-bold text-gradient mb-6">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gold font-semibold mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-matte-black border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-gold font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-matte-black border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gold font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-matte-black border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-gold font-semibold mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 bg-matte-black border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>
                  {submitStatus && (
                    <div
                      className={`p-3 rounded-md ${
                        submitStatus.type === 'success'
                          ? 'bg-green-500/20 text-green-400'
                          : submitStatus.type === 'error'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {submitStatus.message}
                    </div>
                  )}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-8 py-4 bg-gold text-matte-black font-semibold text-lg rounded-md hover:bg-copper transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </motion.button>
                </form>
                <p className="text-gray-400 text-sm mt-4 text-center">
                  Or{' '}
                  <button
                    onClick={() => openWhatsApp('Hello, I would like to contact you.')}
                    className="text-gold hover:text-copper font-semibold"
                  >
                    contact us on WhatsApp
                  </button>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

