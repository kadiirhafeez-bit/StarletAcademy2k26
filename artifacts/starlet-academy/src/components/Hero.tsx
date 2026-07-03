import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { useToast } from '@/hooks/use-toast';

export default function Hero() {
  const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; delay: number; duration: number }[]>([]);
  const targetDate = new Date('2026-07-17T00:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isZero, setIsZero] = useState(false);
  const [hasCelebrated, setHasCelebrated] = useState(false);
  const { toast } = useToast();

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

  const sendGradNotification = () => {
    if (
      'Notification' in window &&
      Notification.permission === 'granted' &&
      new Date().getTime() >= targetDate &&
      !localStorage.getItem('gradNotified')
    ) {
      new Notification('Starlet Academy 2k26 🎓', {
        body: 'Congratulations! Today is the day. We did it!',
      });
      localStorage.setItem('gradNotified', 'true');
    }
  };

  useEffect(() => {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'granted') {
      sendGradNotification();
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then((result) => {
        if (result === 'granted') sendGradNotification();
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerCelebration = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;
    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
    toast({ title: 'We Did It! 🎓', description: 'Congratulations to the Class of 2026!', duration: 10000 });
    if ('Notification' in window && Notification.permission === 'granted' && !localStorage.getItem('gradNotified')) {
      new Notification('Starlet Academy 2k26 🎓', { body: 'Congratulations! Today is the day. We did it!' });
      localStorage.setItem('gradNotified', 'true');
    }
  };

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const distance = targetDate - now;
      if (distance <= 0) {
        setIsZero(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        if (!hasCelebrated) { triggerCelebration(); setHasCelebrated(true); }
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetDate, hasCelebrated]);

  const timeUnits = [
    { label: 'Days',    value: timeLeft.days },
    { label: 'Hours',   value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-[#1D1D1F] flex flex-col items-center justify-center text-[#F5F5F7]">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 opacity-40 mix-blend-screen"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(29,29,31,1) 0%, rgba(15,23,42,1) 50%, rgba(29,29,31,1) 100%)",
            "radial-gradient(circle at 80% 70%, rgba(30,20,50,1) 0%, rgba(15,23,42,1) 50%, rgba(29,29,31,1) 100%)",
            "radial-gradient(circle at 50% 50%, rgba(200,150,12,0.15) 0%, rgba(15,23,42,1) 50%, rgba(29,29,31,1) 100%)",
            "radial-gradient(circle at 20% 30%, rgba(29,29,31,1) 0%, rgba(15,23,42,1) 50%, rgba(29,29,31,1) 100%)",
          ],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white opacity-40"
            style={{ width: star.size, height: star.size, left: `${star.x}%`, top: '110%' }}
            animate={{ y: ['0vh', '-120vh'], x: Math.random() > 0.5 ? ['0vw', '10vw'] : ['0vw', '-10vw'], opacity: [0, 0.8, 0] }}
            transition={{ duration: star.duration, delay: star.delay, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center gap-10">
        {/* Headline */}
        <AnimatePresence mode="wait">
          {!isZero ? (
            <motion.div
              key="main"
              className="flex flex-col items-center gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <h1 className="font-serif italic uppercase text-5xl md:text-7xl lg:text-8xl/tight font-light tracking-tight text-white">
                Starlet Academy 2k26
              </h1>
              <p className="font-sans italic uppercase text-sm md:text-base text-[#F5F5F7]/70 font-light max-w-2xl mx-auto tracking-widest">
                The most troublesome yet the most successful set ever produced.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="flex flex-col items-center gap-3"
            >
              <h1 className="font-serif italic uppercase text-6xl md:text-8xl text-white">
                We Did It! 🎓
              </h1>
              <p className="font-sans italic uppercase text-lg md:text-xl text-[#C8960C] font-light tracking-widest">
                Congratulations, Starlet Academy 2k26
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Countdown Tiles */}
        {!isZero && (
          <motion.div
            className="flex flex-wrap justify-center gap-3 md:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
          >
            {timeUnits.map((unit, i) => (
              <motion.div
                key={unit.label}
                className="flex flex-col items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl w-20 h-24 md:w-28 md:h-32 justify-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 + i * 0.08 }}
              >
                <span className="font-sans text-3xl md:text-4xl font-light text-white mb-1 tabular-nums tracking-tight">
                  {unit.value.toString().padStart(2, '0')}
                </span>
                <span className="font-sans text-[10px] md:text-xs text-white/50 uppercase tracking-widest">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown className="w-8 h-8" strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
}
