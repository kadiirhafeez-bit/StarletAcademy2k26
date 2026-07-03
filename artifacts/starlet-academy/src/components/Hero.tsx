import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    const newStars = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
    }));
    setStars(newStars);
  }, []);

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-[#1D1D1F] flex flex-col items-center justify-center text-[#F5F5F7]">
      {/* Animated Gradient Background */}
      <motion.div 
        className="absolute inset-0 opacity-40 mix-blend-screen"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(29, 29, 31, 1) 0%, rgba(15, 23, 42, 1) 50%, rgba(29, 29, 31, 1) 100%)",
            "radial-gradient(circle at 80% 70%, rgba(30, 20, 50, 1) 0%, rgba(15, 23, 42, 1) 50%, rgba(29, 29, 31, 1) 100%)",
            "radial-gradient(circle at 50% 50%, rgba(200, 150, 12, 0.15) 0%, rgba(15, 23, 42, 1) 50%, rgba(29, 29, 31, 1) 100%)",
            "radial-gradient(circle at 20% 30%, rgba(29, 29, 31, 1) 0%, rgba(15, 23, 42, 1) 50%, rgba(29, 29, 31, 1) 100%)",
          ]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating Particles/Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white opacity-40"
            style={{
              width: star.size,
              height: star.size,
              left: `${star.x}%`,
              top: '110%',
            }}
            animate={{
              y: ['0vh', '-120vh'],
              x: Math.random() > 0.5 ? ['0vw', '10vw'] : ['0vw', '-10vw'],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-[-10vh]">
        <motion.h1 
          className="font-serif text-5xl md:text-7xl lg:text-8xl/tight font-light tracking-tight text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          Starlet Academy 2k26
        </motion.h1>
        
        <motion.p 
          className="font-sans text-lg md:text-xl text-[#F5F5F7]/80 font-light max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
        >
          The most troublesome yet the most successful set ever produced.
        </motion.p>
      </div>

      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-8 h-8 font-light" strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
}
