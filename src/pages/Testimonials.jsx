import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import CTAButton from '../components/CTAButton'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      rating: 5,
      comment: 'Best salon experience ever! The barbers are true professionals and the service is exceptional. I\'ve been coming here for 2 years and never disappointed.',
      service: 'Haircut & Styling',
      date: '2 weeks ago',
    },
    {
      name: 'Amit Sharma',
      rating: 5,
      comment: 'The beard grooming service is outstanding. They really know how to shape and style a beard. Highly recommended for anyone looking for premium grooming.',
      service: 'Beard Grooming',
      date: '1 month ago',
    },
    {
      name: 'Vikram Singh',
      rating: 5,
      comment: 'Premium quality service at reasonable prices. The hygiene standards are top-notch and the staff is very professional. Will definitely come back!',
      service: 'Complete Grooming Package',
      date: '3 weeks ago',
    },
    {
      name: 'Rohit Mehta',
      rating: 5,
      comment: 'The hot towel shave is an experience in itself. Felt like a king! The attention to detail and customer service is unmatched.',
      service: 'Shaving',
      date: '1 week ago',
    },
    {
      name: 'Siddharth Patel',
      rating: 5,
      comment: 'The hair spa treatment did wonders for my hair. It feels so much healthier and looks great. The staff is knowledgeable and friendly.',
      service: 'Hair Spa',
      date: '2 months ago',
    },
    {
      name: 'Karan Desai',
      rating: 5,
      comment: 'I\'ve tried many salons, but this one stands out. The expertise, the products, the environment - everything is premium. Worth every rupee!',
      service: 'Facial & Skin Care',
      date: '1 month ago',
    },
    {
      name: 'Arjun Reddy',
      rating: 5,
      comment: 'The consultation before the service is great. They really understand what you want and deliver exactly that. Professional and skilled team.',
      service: 'Haircut & Styling',
      date: '3 weeks ago',
    },
    {
      name: 'Nikhil Joshi',
      rating: 5,
      comment: 'Clean, hygienic, and professional. The best men\'s salon in the city. The complete grooming package is a must-try!',
      service: 'Complete Grooming Package',
      date: '2 weeks ago',
    },
    {
      name: 'Prateek Agarwal',
      rating: 5,
      comment: 'Excellent service and great value for money. The barbers are experienced and know their craft. Highly satisfied with the results.',
      service: 'Beard Grooming',
      date: '1 month ago',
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
              Client Testimonials
            </h1>
            <p className="text-xl text-gray-300 font-body">
              See what our clients say about us
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-matte-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-charcoal p-6 rounded-lg luxury-shadow hover-lift"
              >
                <div className="flex items-start mb-4">
                  <FaQuoteLeft className="text-gold text-2xl mr-3 mt-1" />
                  <div className="flex-1">
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="text-gold" />
                      ))}
                    </div>
                    <p className="text-gray-300 italic leading-relaxed">
                      "{testimonial.comment}"
                    </p>
                  </div>
                </div>
                <div className="border-t border-gold/20 pt-4 mt-4">
                  <p className="text-gold font-semibold text-lg">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.service}</p>
                  <p className="text-gray-500 text-xs mt-1">{testimonial.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Average Rating */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-heading font-bold text-gradient mb-6">
              Our Rating
            </h2>
            <div className="flex justify-center items-center space-x-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-gold text-4xl" />
              ))}
            </div>
            <p className="text-3xl font-bold text-white mb-2">5.0 / 5.0</p>
            <p className="text-gray-400 text-lg mb-8">
              Based on {testimonials.length}+ client reviews
            </p>
            <CTAButton text="Book Your Appointment" />
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Testimonials

