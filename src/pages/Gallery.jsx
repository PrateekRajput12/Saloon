import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes } from 'react-icons/fa'

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  const categories = ['All', 'Haircut', 'Beard', 'Shaving', 'Hair Spa', 'Facial']

  const images = [
    { id: 1, category: 'Haircut', url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800' },
    { id: 2, category: 'Beard', url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800' },
    { id: 3, category: 'Haircut', url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800' },
    { id: 4, category: 'Shaving', url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800' },
    { id: 5, category: 'Hair Spa', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800' },
    { id: 6, category: 'Facial', url: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800' },
    { id: 7, category: 'Haircut', url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800' },
    { id: 8, category: 'Beard', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800' },
    { id: 9, category: 'Haircut', url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800' },
    { id: 10, category: 'Shaving', url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800' },
    { id: 11, category: 'Hair Spa', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800' },
    { id: 12, category: 'Facial', url: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800' },
  ]

  const filteredImages = selectedCategory === 'All' 
    ? images 
    : images.filter(img => img.category === selectedCategory)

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
              Our Gallery
            </h1>
            <p className="text-xl text-gray-300 font-body">
              See our work and transformations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-10 bg-matte-black">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-md font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-gold text-matte-black'
                    : 'bg-charcoal text-white hover:bg-gold/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-matte-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className="aspect-square overflow-hidden rounded-lg luxury-shadow cursor-pointer hover-lift"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image.url}
                    alt={image.category}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-5xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white text-3xl hover:text-gold transition-colors"
              >
                <FaTimes />
              </button>
              <img
                src={selectedImage.url}
                alt={selectedImage.category}
                className="w-full h-full object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery

