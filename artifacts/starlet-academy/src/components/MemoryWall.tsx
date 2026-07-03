import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const videoFiles = [
  new URL('@assets/BUMY4948_1783115146869.MP4', import.meta.url).href,
  new URL('@assets/CMEF6223_1783115146873.MP4', import.meta.url).href,
  new URL('@assets/COFU8946_1783115146875.MP4', import.meta.url).href,
  new URL('@assets/GIDH0605_1783115146876.MP4', import.meta.url).href,
  new URL('@assets/HLGB8073_1783115146876.MP4', import.meta.url).href,
  new URL('@assets/JAIJ1072_1783115146877.MP4', import.meta.url).href,
  new URL('@assets/KRQD6187_1783115146878.MP4', import.meta.url).href,
  new URL('@assets/MMTZ3983_1783115146878.MP4', import.meta.url).href,
  new URL('@assets/MSZK2050_1783115146879.MP4', import.meta.url).href,
  new URL('@assets/OHYX1660_1783115146880.MP4', import.meta.url).href,
  new URL('@assets/RUXE7503_1783115146881.MP4', import.meta.url).href,
  new URL('@assets/SZTF5879_1783115146881.MP4', import.meta.url).href,
  new URL('@assets/TXKR7785_1783115146882.MP4', import.meta.url).href,
  new URL('@assets/VWTS2485_1783115146883.MP4', import.meta.url).href,
  new URL('@assets/WGPN9947_1783115146884.MP4', import.meta.url).href,
  new URL('@assets/WJVD6547_1783115146886.MP4', import.meta.url).href,
  new URL('@assets/WXWJ4733_1783115146890.MP4', import.meta.url).href,
  new URL('@assets/XMJC7423_1783115146895.MP4', import.meta.url).href,
  new URL('@assets/HWPS6066_1783115146897.MP4', import.meta.url).href,
  new URL('@assets/HPZR2541_1783117923717.MP4', import.meta.url).href,
  new URL('@assets/KPOF9969_1783117923718.MP4', import.meta.url).href,
  new URL('@assets/QCSS2670_1783117923718.MP4', import.meta.url).href,
  new URL('@assets/YAJA4523_1783117923719.MP4', import.meta.url).href,
];

function VideoCard({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
          setIsPlaying(true);
        } else {
          el.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      className="snap-center shrink-0 w-[260px] h-[460px] md:w-[320px] md:h-[560px] rounded-3xl overflow-hidden relative group cursor-pointer bg-black"
      whileHover={{ scale: 0.97 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Subtle gradient overlay at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      {/* Playing indicator */}
      {isPlaying && (
        <div className="absolute top-4 right-4 flex gap-[3px] items-end h-5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-[3px] bg-white/80 rounded-full"
              animate={{ height: ['60%', '100%', '40%', '80%', '60%'] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function MemoryWall() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  // Slow auto-scroll — pauses when user hovers
  useEffect(() => {
    let animationId: number;
    const container = scrollRef.current;

    const tick = () => {
      if (container && !isHovered) {
        container.scrollLeft += 0.6;
        if (
          container.scrollLeft >=
          container.scrollWidth - container.clientWidth - 2
        ) {
          container.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationId);
  }, [isHovered]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden bg-[#1D1D1F] text-white"
    >
      {/* Parallax gold tint */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,150,12,0.06),transparent_50%)]"
        style={{ y }}
      />

      <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4">
            Memory Wall
          </h2>
          <p className="font-sans text-lg md:text-xl text-white/50 font-light">
            {videoFiles.length} moments playing on repeat — forever
          </p>
        </motion.div>
      </div>

      <div
        className="relative z-10 w-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-6 px-6 md:px-12 overflow-x-auto py-4 pb-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Render twice for seamless loop */}
          {[...videoFiles, ...videoFiles].map((src, i) => (
            <VideoCard key={i} src={src} />
          ))}
        </div>
      </div>
    </section>
  );
}
