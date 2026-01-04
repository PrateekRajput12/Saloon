import { motion } from 'framer-motion'
import { GiScissors } from 'react-icons/gi'
import { FaCut, FaSprayCan, FaHandSparkles, FaClock } from 'react-icons/fa'
import CTAButton from '../components/CTAButton'

const Services = () => {
    const services = [
        {
            icon: <GiScissors />,
            title: 'Haircut & Styling',
            description: 'Expert haircuts tailored to your face shape and style preferences. From classic to modern, we do it all.',
            price: '₹300 - ₹800',
            duration: '30-45 min',
            features: [
                'Consultation included',
                'Hair wash',
                'Styling products',
                'Expert styling advice',
            ],
        },
        {
            icon: <FaCut />,
            title: 'Beard Grooming',
            description: 'Professional beard trimming, shaping, and styling. Keep your beard looking sharp and well-maintained.',
            price: '₹200 - ₹500',
            duration: '20-30 min',
            features: [
                'Beard trimming',
                'Shaping & styling',
                'Beard oil application',
                'Hot towel treatment',
            ],
        },
        {
            icon: <FaSprayCan />,
            title: 'Shaving',
            description: 'Traditional hot towel shave with premium products. Experience the classic barbershop shave.',
            price: '₹250 - ₹600',
            duration: '25-35 min',
            features: [
                'Hot towel prep',
                'Premium shaving cream',
                'Straight razor shave',
                'Post-shave treatment',
            ],
        },
        {
            icon: <FaHandSparkles />,
            title: 'Hair Spa',
            description: 'Relaxing hair spa treatments for deep conditioning and hair health. Rejuvenate your hair.',
            price: '₹500 - ₹1500',
            duration: '45-60 min',
            features: [
                'Deep conditioning',
                'Scalp massage',
                'Hair mask treatment',
                'Hair wash & styling',
            ],
        },
        {
            icon: <FaHandSparkles />,
            title: 'Facial & Skin Care',
            description: 'Men\'s facial treatments for healthy, glowing skin. Deep cleansing and hydration.',
            price: '₹400 - ₹1200',
            duration: '40-50 min',
            features: [
                'Deep cleansing',
                'Exfoliation',
                'Face mask',
                'Moisturizing',
            ],
        },
        {
            icon: <GiScissors />,
            title: 'Complete Grooming Package',
            description: 'Full grooming experience including haircut, beard, shave, and facial. The ultimate package.',
            price: '₹1200 - ₹2500',
            duration: '90-120 min',
            features: [
                'Haircut & styling',
                'Beard grooming',
                'Hot towel shave',
                'Facial treatment',
            ],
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
                            Our Services
                        </h1>
                        <p className="text-xl text-gray-300 font-body">
                            Premium grooming services designed for the modern gentleman
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-matte-black">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className="bg-charcoal rounded-lg overflow-hidden luxury-shadow hover-lift"
                            >
                                <div className="p-8">
                                    <div className="text-5xl text-gold mb-4">{service.icon}</div>
                                    <h3 className="text-2xl font-heading font-semibold text-white mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-400 mb-6">{service.description}</p>

                                    <div className="flex items-center justify-between mb-6 pb-6 border-b border-gold/20">
                                        <div>
                                            <p className="text-gold font-semibold text-lg">{service.price}</p>
                                            <p className="text-gray-500 text-sm">Starting from</p>
                                        </div>
                                        <div className="flex items-center space-x-2 text-gray-400">
                                            <FaClock />
                                            <span className="text-sm">{service.duration}</span>
                                        </div>
                                    </div>

                                    <ul className="space-y-2 mb-6">
                                        {service.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-start space-x-2">
                                                <span className="text-gold mt-1">✓</span>
                                                <span className="text-gray-300 text-sm">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <CTAButton
                                        text="Book This Service"
                                        serviceName={service.title}
                                        variant="primary"
                                        className="w-full"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Additional Info */}
            <section className="py-20 bg-charcoal">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <h2 className="text-4xl font-heading font-bold text-gradient mb-6">
                            Customized Services Available
                        </h2>
                        <p className="text-gray-300 text-lg mb-8">
                            We understand that every client is unique. Our expert barbers can customize any service
                            to match your specific needs and preferences. Whether you want a subtle trim or a complete
                            transformation, we're here to make it happen.
                        </p>
                        <p className="text-gray-400 mb-8">
                            All services include complimentary consultation, premium products, and expert styling advice.
                            Walk-ins welcome, but appointments are recommended for best experience.
                        </p>
                        <CTAButton text="Book Your Appointment" />
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default Services

