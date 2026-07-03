import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useCallback } from 'react';

const images = [
  { id: 1,  src: new URL('@assets/IMG_3393_1783114317684.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 2,  src: new URL('@assets/IMG_3394_1783114354213.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 3,  src: new URL('@assets/IMG_3395_1783114380217.JPG', import.meta.url).href, aspect: 'aspect-[3/4] md:row-span-2' },
  { id: 4,  src: new URL('@assets/IMG_3396_1783114403618.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 5,  src: new URL('@assets/IMG_3397_1783114421369.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 6,  src: new URL('@assets/IMG_3398_1783114441551.JPG', import.meta.url).href, aspect: 'aspect-square md:col-span-2' },
  { id: 7,  src: new URL('@assets/IMG_3399_1783114465523.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 8,  src: new URL('@assets/IMG_3400_1783114490177.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 9,  src: new URL('@assets/IMG_3401_1783114541636.JPG', import.meta.url).href, aspect: 'aspect-[3/4] md:row-span-2' },
  { id: 10, src: new URL('@assets/IMG_3402_1783114561958.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 11, src: new URL('@assets/IMG_3403_1783114592817.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 12, src: new URL('@assets/IMG_3405_1783114612152.JPG', import.meta.url).href, aspect: 'aspect-square md:col-span-2' },
  { id: 13, src: new URL('@assets/IMG_3406_1783114627589.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 14, src: new URL('@assets/IMG_3409_1783114656495.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 15, src: new URL('@assets/IMG_3410_1783114677944.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 16, src: new URL('@assets/IMG_3413_1783114701606.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 17, src: new URL('@assets/IMG_3417_1783114732866.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 18, src: new URL('@assets/IMG_3421_1783114751713.PNG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 19, src: new URL('@assets/IMG_3420_1783114772730.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 20, src: new URL('@assets/IMG_3408_1783116506679.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 21, src: new URL('@assets/IMG_3411_1783116506682.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 22, src: new URL('@assets/IMG_3412_1783116506683.JPG', import.meta.url).href, aspect: 'aspect-[3/4] md:row-span-2' },
  { id: 23, src: new URL('@assets/IMG_3414_1783116506684.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 24, src: new URL('@assets/IMG_3415_1783116506684.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 25, src: new URL('@assets/IMG_3416_1783116506685.JPG', import.meta.url).href, aspect: 'aspect-square md:col-span-2' },
  { id: 26, src: new URL('@assets/IMG_3418_1783116506686.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 27, src: new URL('@assets/IMG_3326_1783116603675.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 28, src: new URL('@assets/IMG_3337_1783116603675.JPG', import.meta.url).href, aspect: 'aspect-[3/4] md:row-span-2' },
  { id: 29, src: new URL('@assets/IMG_3342_1783116603675.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 30, src: new URL('@assets/IMG_3344_1783116603676.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 31, src: new URL('@assets/IMG_3355_1783116603676.JPG', import.meta.url).href, aspect: 'aspect-square md:col-span-2' },
  { id: 32, src: new URL('@assets/IMG_3357_1783116603677.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 33, src: new URL('@assets/SBAG0342_1783116603677.PNG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 34, src: new URL('@assets/IMG_3299_1783116603674.JPG', import.meta.url).href, aspect: 'aspect-[3/4]' },
  { id: 35, src: new URL('@assets/IMG_3217_1783117923717.JPG', import.meta.url).href, aspect: 'aspect-[4/3] md:col-span-2' },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedImage = selectedIndex !== null ? images[selectedIndex] : null;

  const prev = useCallback(() => {
    setSelectedIndex((i) => (i !== null ? (i - 1 + images.length) % images.length : null));
  }, []);

  const next = useCallback(() => {
    setSelectedIndex((i) => (i !== null ? (i + 1) % images.length : null));
  }, []);

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1400px] mx-auto bg-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1D1D1F] mb-4 text-center">
          Our Moments
        </h2>
        <p className="text-center text-[#6E6E73] font-sans text-base md:text-lg mb-16">
          {images.length} memories captured forever
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-min gap-3 md:gap-4">
        {images.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.04, ease: 'easeOut' }}
            className={`${item.aspect} relative group cursor-pointer rounded-2xl overflow-hidden bg-[#F5F5F7] hover:shadow-2xl transition-all duration-500`}
            onClick={() => setSelectedIndex(index)}
          >
            <img
              src={item.src}
              alt={`Graduation memory ${item.id}`}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
            {/* Subtle gold shimmer on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-[#C8960C]/20 to-transparent" />
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-2xl"
            onClick={() => setSelectedIndex(null)}
          >
            {/* Close button */}
            <button
              className="absolute top-5 right-5 z-10 text-white/60 hover:text-white transition-colors bg-white/10 rounded-full p-2"
              onClick={() => setSelectedIndex(null)}
            >
              <X className="w-6 h-6 stroke-[1.5]" />
            </button>

            {/* Prev */}
            <button
              className="absolute left-3 sm:left-6 z-10 text-white/60 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-3"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.div
              key={selectedImage.id}
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[85vh] max-w-[90vw] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={`Graduation memory ${selectedImage.id}`}
                className="max-h-[85vh] max-w-[90vw] object-contain"
              />
              {/* Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md text-white/80 text-xs font-sans px-3 py-1.5 rounded-full">
                {(selectedIndex ?? 0) + 1} / {images.length}
              </div>
            </motion.div>

            {/* Next */}
            <button
              className="absolute right-3 sm:right-6 z-10 text-white/60 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-3"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
