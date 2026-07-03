import { motion } from 'framer-motion';

export default function Story() {
  const quote = "Every class has a story. Ours is unforgettable. We laughed louder, made more memories, broke a few rules, achieved incredible success, and built friendships that will last a lifetime. Starlet Academy 2k26 isn't just a graduating class — it's a family.";
  
  const words = quote.split(" ");

  return (
    <section className="py-32 md:py-48 px-6 md:px-12 bg-[#F5F5F7] flex items-center justify-center overflow-hidden relative">
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.h2 
          className="font-serif text-3xl md:text-4xl text-[#1D1D1F]/40 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Our Story
        </motion.h2>

        <motion.div 
          className="w-12 h-px bg-[#C8960C] mx-auto mb-16"
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
        />

        <div className="font-serif text-3xl md:text-5xl lg:text-6xl/tight text-[#1D1D1F] mb-16 flex flex-wrap justify-center gap-x-3 gap-y-2 md:gap-x-4 md:gap-y-4">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.div 
          className="w-12 h-px bg-[#C8960C] mx-auto"
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.8, ease: "circOut" }}
        />
      </div>

      {/* Decorative large quotes */}
      <motion.div 
        className="absolute top-12 left-4 md:top-24 md:left-24 text-[20rem] md:text-[30rem] leading-none font-serif text-[#1D1D1F]/5 select-none pointer-events-none"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      >
        "
      </motion.div>
    </section>
  );
}
