import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { useToast } from '@/hooks/use-toast';

export default function Countdown() {
  const targetDate = new Date('2026-07-17T00:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isZero, setIsZero] = useState(false);
  const [hasCelebrated, setHasCelebrated] = useState(false);
  const { toast } = useToast();

  const sendGradNotification = () => {
    if (
      'Notification' in window &&
      Notification.permission === 'granted' &&
      new Date().getTime() >= targetDate &&
      !localStorage.getItem('gradNotified')
    ) {
      new Notification('Starlet Academy 2k26 🎓', {
        body: "Congratulations! Today is the day. We did it!",
      });
      localStorage.setItem('gradNotified', 'true');
    }
  };

  useEffect(() => {
    if (!('Notification' in window)) return;

    if (Notification.permission === 'granted') {
      // Already have permission — fire immediately if past graduation date
      sendGradNotification();
    } else if (Notification.permission !== 'denied') {
      // Ask for permission, then fire if granted and past graduation date
      Notification.requestPermission().then((result) => {
        if (result === 'granted') {
          sendGradNotification();
        }
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        setIsZero(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        if (!hasCelebrated) {
          triggerCelebration();
          setHasCelebrated(true);
        }
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate, hasCelebrated]);

  const triggerCelebration = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    toast({
      title: "We Did It! 🎓",
      description: "Congratulations to the Class of 2026!",
      duration: 10000,
    });
    
    // Trigger notification
    if ('Notification' in window && Notification.permission === 'granted') {
      if (!localStorage.getItem('gradNotified')) {
        new Notification("Starlet Academy 2k26 🎓", { 
          body: "Congratulations! Today is the day. We did it!" 
        });
        localStorage.setItem('gradNotified', 'true');
      }
    }
  };

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section className="py-24 md:py-40 px-6 bg-[#1D1D1F] text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,rgba(200,150,12,0.5),transparent_70%)]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {!isZero ? (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-5xl text-white mb-16">
                The Day We've Been Waiting For
              </h2>
              
              <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                {timeUnits.map((unit, i) => (
                  <motion.div 
                    key={unit.label}
                    className="flex flex-col items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl w-24 h-28 md:w-32 md:h-36 justify-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <span className="font-sans text-4xl md:text-5xl font-light text-white mb-2 tabular-nums tracking-tight">
                      {unit.value.toString().padStart(2, '0')}
                    </span>
                    <span className="font-sans text-xs md:text-sm text-white/50 uppercase tracking-widest">
                      {unit.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <h2 className="font-serif text-6xl md:text-8xl text-white mb-6">
                We Did It! 🎓
              </h2>
              <p className="font-sans text-xl md:text-2xl text-[#C8960C] font-light">
                Congratulations, Starlet Academy 2k26
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
