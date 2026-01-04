import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { openWhatsApp } from '../utils/whatsapp'

const WhatsAppButton = () => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <button
        onClick={() => openWhatsApp('Hello, I would like to book an appointment.')}
        className="bg-[#25D366] text-white p-4 rounded-full shadow-lg luxury-shadow hover:bg-[#20BA5A] transition-colors flex items-center space-x-2"
        aria-label="Contact on WhatsApp"
      >
        <FaWhatsapp size={28} />
        <span className="hidden md:block font-semibold">Book Now</span>
      </button>
    </motion.div>
  )
}

export default WhatsAppButton

