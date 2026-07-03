import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Phone, X } from 'lucide-react';

const contacts = [
  { name: 'NAJD',     number: '09020636489' },
  { name: 'DANI',     number: '09134847558' },
  { name: 'TIMZ',     number: '09058257693' },
  { name: 'AMADZ',    number: '08102666346' },
  { name: 'HFX',      number: '07076266582' },
  { name: 'BOOBZ',    number: '07071095989' },
  { name: 'DEIN',     number: '09127017530' },
  { name: 'JAE',      number: '08108069869' },
  { name: 'ADA',      number: '07025917411' },
  { name: 'KOMBS',    number: '09136639504' },
  { name: 'THEO',     number: '07075550909' },
  { name: 'VIC',      number: '08076901119' },
  { name: 'PRINCESS', number: '07025461677' },
  { name: 'KINIS',    number: '09162475959' },
  { name: 'ZOE',      number: '08102686413' },
];

export default function PhoneBooth() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating trigger button */}
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#1D1D1F] border border-[#C8960C]/60 text-[#C8960C] font-sans text-xs uppercase tracking-widest px-4 py-3 rounded-full shadow-lg backdrop-blur-md hover:bg-[#C8960C] hover:text-[#1D1D1F] transition-colors duration-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
        Phone Booth
      </motion.button>

      {/* Popup */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed bottom-20 right-6 z-50 w-72 max-h-[70vh] flex flex-col rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              style={{ background: 'rgba(20,20,22,0.95)' }}
              initial={{ opacity: 0, scale: 0.88, y: 20, transformOrigin: 'bottom right' }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#C8960C]" strokeWidth={1.5} />
                  <span className="font-serif italic text-white text-base tracking-wide">Phone Booth</span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-white/40 hover:text-white/80 transition-colors"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Contact list */}
              <div className="overflow-y-auto flex-1 px-3 py-3 space-y-1 scrollbar-none">
                {contacts.map((c, i) => (
                  <motion.a
                    key={c.name}
                    href={`tel:${c.number}`}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl group hover:bg-white/5 transition-colors duration-200"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.03, duration: 0.3, ease: 'easeOut' }}
                  >
                    <span className="font-sans italic uppercase text-xs tracking-widest text-white/70 group-hover:text-white transition-colors">
                      {c.name}
                    </span>
                    <span className="font-sans text-xs text-[#C8960C]/80 group-hover:text-[#C8960C] transition-colors tabular-nums">
                      {c.number}
                    </span>
                  </motion.a>
                ))}
              </div>

              {/* Footer glow line */}
              <div className="h-px bg-gradient-to-r from-transparent via-[#C8960C]/40 to-transparent shrink-0" />
              <p className="text-center font-sans text-[10px] text-white/20 py-3 italic tracking-widest shrink-0">
                Starlet Academy 2k26
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
