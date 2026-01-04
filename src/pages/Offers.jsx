import { motion } from 'framer-motion'
import { FaPercent, FaGift, FaCrown, FaCalendarCheck } from 'react-icons/fa'
import CTAButton from '../components/CTAButton'

const Offers = () => {
  const offers = [
    {
      icon: <FaPercent />,
      title: 'First Visit Discount',
      discount: '20% OFF',
      description: 'Get 20% off on your first visit. Valid on all services.',
      validUntil: 'Ongoing',
      code: 'FIRST20',
    },
    {
      icon: <FaGift />,
      title: 'Referral Bonus',
      discount: '₹200 OFF',
      description: 'Refer a friend and both get ₹200 off on your next visit.',
      validUntil: 'Ongoing',
      code: 'REFER200',
    },
    {
      icon: <FaCrown />,
      title: 'Weekend Special',
      discount: '15% OFF',
      description: 'Special discount on weekends. Book your Saturday or Sunday appointment.',
      validUntil: 'Every Weekend',
      code: 'WEEKEND15',
    },
    {
      icon: <FaCalendarCheck />,
      title: 'Early Bird Offer',
      discount: '₹150 OFF',
      description: 'Book appointments between 9 AM - 11 AM and save ₹150.',
      validUntil: 'Daily',
      code: 'EARLY150',
    },
  ]

  const memberships = [
    {
      name: 'Basic Plan',
      price: '₹2,000',
      duration: '3 Months',
      services: [
        '4 Haircuts',
        '2 Beard Grooming',
        '10% off on all services',
        'Priority booking',
      ],
      popular: false,
    },
    {
      name: 'Premium Plan',
      price: '₹4,500',
      duration: '6 Months',
      services: [
        '8 Haircuts',
        '4 Beard Grooming',
        '2 Hair Spa',
        '15% off on all services',
        'Priority booking',
        'Free consultation',
      ],
      popular: true,
    },
    {
      name: 'Elite Plan',
      price: '₹8,000',
      duration: '12 Months',
      services: [
        '16 Haircuts',
        '8 Beard Grooming',
        '4 Hair Spa',
        '2 Facials',
        '20% off on all services',
        'Priority booking',
        'Free consultation',
        'Complimentary products',
      ],
      popular: false,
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
              Offers & Memberships
            </h1>
            <p className="text-xl text-gray-300 font-body">
              Exclusive deals and membership plans for our valued clients
            </p>
          </motion.div>
        </div>
      </section>

      {/* Current Offers */}
      <section className="py-20 bg-matte-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-heading font-bold text-gradient mb-4">
              Current Offers
            </h2>
            <p className="text-gray-400 text-lg">
              Limited time offers - Don't miss out!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offers.map((offer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-charcoal rounded-lg luxury-shadow hover-lift p-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-gold text-matte-black px-3 py-1 text-xs font-bold">
                  {offer.discount}
                </div>
                <div className="text-4xl text-gold mb-4">{offer.icon}</div>
                <h3 className="text-xl font-heading font-semibold text-white mb-2">
                  {offer.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{offer.description}</p>
                <div className="border-t border-gold/20 pt-4">
                  <p className="text-gray-500 text-xs mb-2">Valid: {offer.validUntil}</p>
                  <p className="text-gold font-semibold text-sm">Code: {offer.code}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-heading font-bold text-gradient mb-4">
              Membership Plans
            </h2>
            <p className="text-gray-400 text-lg">
              Choose a plan that suits your grooming needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {memberships.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`bg-matte-black rounded-lg luxury-shadow p-8 relative ${
                  plan.popular ? 'border-2 border-gold' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gold text-matte-black px-4 py-1 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-heading font-bold text-gradient mb-2">
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 ml-2">/{plan.duration}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.services.map((service, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-gold mt-1">✓</span>
                      <span className="text-gray-300">{service}</span>
                    </li>
                  ))}
                </ul>
                <CTAButton
                  text="Get This Plan"
                  variant="primary"
                  className="w-full"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms & Conditions */}
      <section className="py-20 bg-matte-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-heading font-bold text-gradient mb-6 text-center">
              Terms & Conditions
            </h2>
            <div className="bg-charcoal p-8 rounded-lg space-y-4 text-gray-300">
              <p>
                • Offers cannot be combined with other promotions or discounts.
              </p>
              <p>
                • Membership plans are non-refundable but transferable.
              </p>
              <p>
                • All offers are subject to availability and may be withdrawn at any time.
              </p>
              <p>
                • Membership services must be used within the validity period.
              </p>
              <p>
                • For more details, contact us via WhatsApp or visit our salon.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Offers

