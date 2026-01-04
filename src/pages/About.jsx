import { motion } from 'framer-motion'
import { FaAward, FaUsers, FaShieldAlt, FaHeart } from 'react-icons/fa'
import CTAButton from '../components/CTAButton'

const About = () => {
  const stats = [
    { icon: <FaAward />, number: '10+', label: 'Years Experience' },
    { icon: <FaUsers />, number: '5000+', label: 'Happy Clients' },
    { icon: <FaShieldAlt />, number: '100%', label: 'Hygiene Standards' },
    { icon: <FaHeart />, number: '98%', label: 'Client Satisfaction' },
  ]

  const barbers = [
    {
      name: 'Rajesh Kumar',
      role: 'Master Barber',
      experience: '12 Years',
      specialty: 'Haircut & Styling',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    {
      name: 'Amit Sharma',
      role: 'Beard Specialist',
      experience: '8 Years',
      specialty: 'Beard Grooming',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    },
    {
      name: 'Vikram Singh',
      role: 'Senior Stylist',
      experience: '10 Years',
      specialty: 'Hair Spa & Treatment',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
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
              About Us
            </h1>
            <p className="text-xl text-gray-300 font-body">
              Crafting excellence in men's grooming since 2013
            </p>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-matte-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-heading font-bold text-gradient mb-6">
                Our Story
              </h2>
              <p className="text-gray-300 mb-4 text-lg leading-relaxed">
                Founded in 2013, Premium Men's Salon was born from a passion for excellence in men's grooming. 
                We believe that every gentleman deserves to look and feel his absolute best.
              </p>
              <p className="text-gray-300 mb-4 text-lg leading-relaxed">
                Our journey began with a simple vision: to create a space where traditional barbering artistry 
                meets modern luxury. Over the years, we've built a reputation for precision, professionalism, 
                and an unwavering commitment to quality.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Today, we stand as a trusted destination for men who value style, hygiene, and exceptional service. 
                Our team of master barbers brings decades of combined experience, ensuring every client leaves 
                looking and feeling premium.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-lg overflow-hidden luxury-shadow">
                <img
                  src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800"
                  alt="Salon interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-5xl text-gold mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-4xl font-heading font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Values */}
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
              Our Vision & Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Excellence',
                description: 'We strive for perfection in every cut, every service, every interaction.',
              },
              {
                title: 'Hygiene',
                description: 'Your safety is our priority. Sterilized tools and sanitized environment always.',
              },
              {
                title: 'Innovation',
                description: 'Staying ahead with latest trends and techniques in men\'s grooming.',
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-charcoal p-8 rounded-lg luxury-shadow text-center"
              >
                <h3 className="text-2xl font-heading font-semibold text-gold mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-300">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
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
              Meet Our Expert Team
            </h2>
            <p className="text-gray-400 text-lg">
              Skilled professionals dedicated to your grooming excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {barbers.map((barber, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-matte-black rounded-lg overflow-hidden luxury-shadow hover-lift"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={barber.image}
                    alt={barber.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-semibold text-white mb-1">
                    {barber.name}
                  </h3>
                  <p className="text-gold mb-2">{barber.role}</p>
                  <p className="text-gray-400 text-sm mb-1">
                    Experience: {barber.experience}
                  </p>
                  <p className="text-gray-400 text-sm">
                    Specialty: {barber.specialty}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hygiene Standards */}
      <section className="py-20 bg-matte-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-lg overflow-hidden luxury-shadow">
                <img
                  src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800"
                  alt="Hygiene standards"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-heading font-bold text-gradient mb-6">
                Hygiene & Safety Standards
              </h2>
              <ul className="space-y-4">
                {[
                  'All tools are sterilized after every use',
                  'Disposable items used wherever possible',
                  'Regular sanitization of all surfaces',
                  'Clean towels and capes for every client',
                  'Well-ventilated and hygienic environment',
                  'Staff trained in health and safety protocols',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="text-gold mt-1">✓</span>
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-matte-black via-charcoal to-matte-black">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-heading font-bold text-gradient mb-6">
              Experience Premium Grooming
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Book your appointment with our expert team today
            </p>
            <CTAButton text="Book on WhatsApp" />
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About

