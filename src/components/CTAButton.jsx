import { motion } from 'framer-motion'
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa'
import { openWhatsApp, generateBookingMessage } from '../utils/whatsapp'

const CTAButton = ({ 
  text = 'Book on WhatsApp', 
  serviceName = '', 
  date = '', 
  time = '',
  variant = 'primary',
  className = ''
}) => {
  const handleClick = () => {
    const message = serviceName 
      ? generateBookingMessage(serviceName, date, time)
      : 'Hello, I would like to book an appointment.'
    openWhatsApp(message)
  }

  const baseClasses = 'px-8 py-4 rounded-md font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 hover-lift'
  
  const variants = {
    primary: 'bg-gold text-matte-black hover:bg-copper',
    secondary: 'bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-matte-black',
    outline: 'bg-matte-black border-2 border-white text-white hover:bg-white hover:text-matte-black'
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      <FaWhatsapp size={20} />
      <span>{text}</span>
      <FaArrowRight size={16} />
    </motion.button>
  )
}

export default CTAButton

