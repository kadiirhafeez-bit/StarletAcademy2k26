import { motion, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

export default function MemoryWall() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  
  // Auto-scroll logic for the horizontal strip
  useEffect(() => {
    let animationId: number;
    const scrollContainer = scrollRef.current;
    
    const scroll = () => {
      if (scrollContainer && !isHovered) {
        scrollContainer.scrollLeft += 1;
        // Reset to beginning for infinite feel (simple approach)
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth - 1) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isHovered]);

  const videos = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden bg-[#1D1D1F] text-white"
    >
      <motion.div 
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,150,12,0.05),transparent_40%)]" 
        style={{ y }} 
      />

      <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4">Memory Wall</h2>
          <p className="font-sans text-lg md:text-xl text-white/60 font-light">The moments we'll never forget</p>
        </motion.div>
      </div>

      <div 
        className="relative z-10 w-full overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div 
          ref={scrollRef}
          className="flex gap-4 md:gap-8 px-6 md:px-12 overflow-x-auto hide-scrollbar snap-x snap-mandatory py-4"
        >
          {videos.map((id) => (
            <motion.div
              key={id}
              className="snap-center shrink-0 w-[280px] h-[400px] md:w-[360px] md:h-[500px] rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center justify-center group cursor-pointer relative overflow-hidden backdrop-blur-sm transition-colors hover:bg-white/10"
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md group-hover:bg-white/20 transition-colors mb-4 border border-white/5">
                <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
              </div>
              <span className="font-sans text-sm tracking-widest text-white/40 uppercase">Video Coming Soon</span>
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D1F]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
          {/* Duplicate for smoother looping scroll effect */}
          {videos.map((id) => (
            <motion.div
              key={`dup-${id}`}
              className="snap-center shrink-0 w-[280px] h-[400px] md:w-[360px] md:h-[500px] rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center justify-center group cursor-pointer relative overflow-hidden backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md group-hover:bg-white/20 transition-colors mb-4 border border-white/5">
                <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
              </div>
              <span className="font-sans text-sm tracking-widest text-white/40 uppercase">Video Coming Soon</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
