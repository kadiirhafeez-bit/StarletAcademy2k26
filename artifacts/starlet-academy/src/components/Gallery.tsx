import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import { useState } from 'react';

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  // 12 placeholders. A mix of landscape, portrait, and square aspects for masonry feel
  const galleryItems = [
    { id: 1, aspect: 'aspect-[4/5]' },
    { id: 2, aspect: 'aspect-square' },
    { id: 3, aspect: 'aspect-video md:col-span-2 md:row-span-2' },
    { id: 4, aspect: 'aspect-square' },
    { id: 5, aspect: 'aspect-[3/4] md:row-span-2' },
    { id: 6, aspect: 'aspect-[4/3]' },
    { id: 7, aspect: 'aspect-square' },
    { id: 8, aspect: 'aspect-video md:col-span-2' },
    { id: 9, aspect: 'aspect-square' },
    { id: 10, aspect: 'aspect-[4/5]' },
    { id: 11, aspect: 'aspect-square' },
    { id: 12, aspect: 'aspect-video' },
  ];

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1400px] mx-auto bg-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1D1D1F] mb-16 text-center">
          Our Moments
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-min gap-4 md:gap-6">
        {galleryItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
            className={`${item.aspect} relative group cursor-pointer rounded-2xl overflow-hidden bg-[#F5F5F7] hover:shadow-xl transition-all duration-500`}
            onClick={() => setSelectedItem(item.id)}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center text-[#1D1D1F]/30 group-hover:text-[#1D1D1F]/60 transition-colors duration-500 bg-white/40 backdrop-blur-[2px]">
              <Camera className="w-8 h-8 mb-3 stroke-[1.5]" />
              <span className="font-sans text-sm font-medium tracking-wide">Photo Coming Soon</span>
            </div>
            {/* Soft scale effect on hover */}
            <div className="absolute inset-0 scale-100 group-hover:scale-105 transition-transform duration-700 ease-out bg-black/5" />
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-xl"
            onClick={() => setSelectedItem(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedItem(null)}
            >
              <X className="w-8 h-8 stroke-[1.5]" />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl aspect-video bg-[#1D1D1F] rounded-2xl flex flex-col items-center justify-center border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Camera className="w-12 h-12 text-white/20 mb-4 stroke-[1]" />
              <p className="text-white/40 font-sans text-lg">Placeholder {selectedItem}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
