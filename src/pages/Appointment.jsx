import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCalendarAlt, FaClock, FaUser, FaPhone, FaCut } from 'react-icons/fa'
import { generateBookingMessage, openWhatsApp } from '../utils/whatsapp'

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
  })

  const services = [
    'Haircut & Styling',
    'Beard Grooming',
    'Shaving',
    'Hair Spa',
    'Facial & Skin Care',
    'Complete Grooming Package',
  ]

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
    '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM',
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.phone || !formData.service || !formData.date || !formData.time) {
      alert('Please fill in all fields')
      return
    }

    const message = generateBookingMessage(
      formData.service,
      formData.date,
      formData.time,
      formData.name
    )
    
    openWhatsApp(message)
  }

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
              Book Appointment
            </h1>
            <p className="text-xl text-gray-300 font-body">
              Fill in your details and we'll redirect you to WhatsApp for confirmation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-matte-black">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-charcoal rounded-lg luxury-shadow p-8 md:p-12"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="flex items-center space-x-2 text-gold font-semibold mb-2">
                    <FaUser />
                    <span>Full Name</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-matte-black border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="flex items-center space-x-2 text-gold font-semibold mb-2">
                    <FaPhone />
                    <span>Phone Number</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-matte-black border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your phone number"
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="flex items-center space-x-2 text-gold font-semibold mb-2">
                    <FaCut />
                    <span>Select Service</span>
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-matte-black border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="">Choose a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="flex items-center space-x-2 text-gold font-semibold mb-2">
                    <FaCalendarAlt />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 bg-matte-black border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="flex items-center space-x-2 text-gold font-semibold mb-2">
                    <FaClock />
                    <span>Preferred Time</span>
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-matte-black border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time, index) => (
                      <option key={index} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-gold text-matte-black font-semibold text-lg rounded-md hover:bg-copper transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Continue to WhatsApp</span>
                </motion.button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-400 text-sm">
                  After submitting, you'll be redirected to WhatsApp with a pre-filled message. 
                  Our team will confirm your appointment shortly.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Booking CTA */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-heading font-bold text-gradient mb-4">
              Prefer Quick Booking?
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              Click the WhatsApp button to book directly without filling the form
            </p>
            <motion.button
              onClick={() => openWhatsApp('Hello, I would like to book an appointment.')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#25D366] text-white font-semibold text-lg rounded-md hover:bg-[#20BA5A] transition-colors"
            >
              Book on WhatsApp Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Appointment

