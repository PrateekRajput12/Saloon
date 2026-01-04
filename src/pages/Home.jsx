import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { GiScissors } from 'react-icons/gi'
import { FaCut, FaSprayCan, FaStar } from 'react-icons/fa'
import CTAButton from '../components/CTAButton'

const Home = () => {
    const services = [
        {
            icon: <GiScissors />,
            title: 'Haircut & Styling',
            description: 'Expert cuts tailored to your style and personality',
        },
        {
            icon: <FaCut />,
            title: 'Beard Grooming',
            description: 'Professional beard trimming and styling',
        },
        {
            icon: <FaSprayCan />,
            title: 'Hair Spa',
            description: 'Relaxing spa treatments for healthy hair',
        },
    ]

    const whyChooseUs = [
        {
            title: '10+ Years Experience',
            description: 'Master barbers with decades of combined expertise',
        },
        {
            title: 'Premium Tools',
            description: 'Using only the finest professional-grade equipment',
        },
        {
            title: 'Hygiene First',
            description: 'Sterilized tools and sanitized environment',
        },
        {
            title: 'Luxury Products',
            description: 'Top-tier grooming products for best results',
        },
    ]

    const testimonials = [
        {
            name: 'Rajesh Kumar',
            rating: 5,
            comment: 'Best salon experience ever! Professional service and amazing results.',
        },
        {
            name: 'Amit Sharma',
            rating: 5,
            comment: 'The barbers here are true artists. Highly recommended!',
        },
        {
            name: 'Vikram Singh',
            rating: 5,
            comment: 'Premium quality service at reasonable prices. Will come back!',
        },
    ]

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-matte-black via-charcoal to-matte-black z-0">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920')] bg-cover bg-center opacity-20"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-6xl md:text-8xl font-heading font-bold mb-6 text-gradient"
                        >
                            PREMIUM MEN'S SALON
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-xl md:text-2xl text-gray-300 mb-8 font-body"
                        >
                            Where Style Meets Excellence
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                        >
                            <CTAButton text="Book on WhatsApp" />
                        </motion.div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-6 h-10 border-2 border-gold rounded-full flex justify-center"
                    >
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="w-1 h-3 bg-gold rounded-full mt-2"
                        />
                    </motion.div>
                </motion.div>
            </section>

            {/* Service Highlights */}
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
                            Our Services
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Premium grooming services tailored for the modern gentleman
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                className="bg-matte-black p-8 rounded-lg luxury-shadow hover-lift"
                            >
                                <div className="text-5xl text-gold mb-4">{service.icon}</div>
                                <h3 className="text-2xl font-heading font-semibold mb-3 text-white">
                                    {service.title}
                                </h3>
                                <p className="text-gray-400 mb-6">{service.description}</p>
                                <Link
                                    to="/services"
                                    className="text-gold hover:text-copper font-semibold transition-colors"
                                >
                                    Learn More →
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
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
                            Why Choose Us
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {whyChooseUs.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className="text-center"
                            >
                                <h3 className="text-xl font-heading font-semibold text-gold mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-400">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Preview */}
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
                            What Our Clients Say
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                className="bg-matte-black p-6 rounded-lg luxury-shadow"
                            >
                                <div className="flex mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <FaStar key={i} className="text-gold" />
                                    ))}
                                </div>
                                <p className="text-gray-300 mb-4 italic">"{testimonial.comment}"</p>
                                <p className="text-gold font-semibold">— {testimonial.name}</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mt-12"
                    >
                        <Link
                            to="/testimonials"
                            className="text-gold hover:text-copper font-semibold text-lg transition-colors"
                        >
                            View All Testimonials →
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 bg-gradient-to-r from-matte-black via-charcoal to-matte-black">
                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-5xl font-heading font-bold text-gradient mb-6">
                            Ready to Transform Your Look?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Book your appointment today and experience premium grooming at its finest
                        </p>
                        <CTAButton text="Book on WhatsApp" />
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default Home

