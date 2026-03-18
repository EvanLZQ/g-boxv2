import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useLanguage } from '../components/context/LanguageContext';
import AnimatedSection from '../components/ui/AnimatedSection';

export default function GalleryPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  // Placeholder images - will be replaced with actual G-Box photos
  const galleryItems = [
    { id: 1, category: 'exterior', type: 'image', src: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800', title: 'G-Box Pro Exterior' },
    { id: 2, category: 'interior', type: 'image', src: 'https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800', title: 'Simulator Setup' },
    { id: 3, category: 'inUse', type: 'image', src: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800', title: 'Golf Session' },
    { id: 4, category: 'exterior', type: 'image', src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', title: 'Modern Design' },
    { id: 5, category: 'interior', type: 'image', src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', title: 'Premium Interior' },
    { id: 6, category: 'inUse', type: 'image', src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800', title: 'Resort Installation' },
    { id: 7, category: 'exterior', type: 'image', src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', title: 'Home Installation' },
    { id: 8, category: 'interior', type: 'image', src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800', title: 'Event Setup' },
    { id: 9, category: 'inUse', type: 'video', src: 'https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800', title: 'Product Demo', isVideo: true },
  ];

  const categories = [
    { id: 'all', label: t.gallery.categories.all },
    { id: 'exterior', label: t.gallery.categories.exterior },
    { id: 'interior', label: t.gallery.categories.interior },
    { id: 'inUse', label: t.gallery.categories.inUse },
  ];

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  const currentIndex = selectedImage ? filteredItems.findIndex(item => item.id === selectedImage.id) : -1;

  const navigateImage = (direction) => {
    if (currentIndex === -1) return;
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % filteredItems.length
      : (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedImage(filteredItems[newIndex]);
  };

  return (
    <div className="min-h-screen bg-[#FEFAE0]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#1B4332] via-[#2D5A45] to-[#1B4332] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#D4AF37] font-medium tracking-wide uppercase text-sm mb-4">
              Visual Tour
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t.gallery.title}
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              {t.gallery.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  rounded-full px-6
                  ${activeCategory === category.id 
                    ? 'bg-[#1B4332] hover:bg-[#2D5A45] text-white' 
                    : 'border-gray-300 text-gray-600 hover:border-[#1B4332] hover:text-[#1B4332]'
                  }
                `}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  onClick={() => setSelectedImage(item)}
                  className="cursor-pointer group"
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                    <img 
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Video indicator */}
                    {item.isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                          <Play className="w-6 h-6 text-[#1B4332] ml-1" />
                        </div>
                      </div>
                    )}

                    {/* Title overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white font-semibold text-lg">{item.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Coming Soon Note */}
          <AnimatedSection className="mt-16 text-center">
            <div className="inline-flex items-center space-x-3 bg-white rounded-full px-6 py-3 shadow-lg">
              <ImageIcon className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-gray-600">{t.gallery.comingSoon}</span>
            </div>
          </AnimatedSection>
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
            {/* Close button */}
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation */}
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-5xl max-h-[80vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                <p className="text-white text-xl font-semibold">{selectedImage.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}