import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { DOCTOR_PORTRAIT_SRC } from '../constants/links';

export function HeroPortrait() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 420], [0, 46]);
  const parallaxScale = useTransform(scrollY, [0, 420], [1, 1.045]);

  return (
    <section
      ref={containerRef}
      aria-label="Identificação profissional do Dr. Almiro Moraes"
      className="relative w-full"
    >
      {/* Full-Width Protagonist Portrait (45-50% of mobile viewport) */}
      <div className="relative h-[47svh] min-h-[340px] max-h-[470px] w-full overflow-hidden bg-[#141414] md:rounded-t-[28px]">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: parallaxY,
                  scale: parallaxScale,
                }
          }
          className="relative h-full w-full will-change-transform"
        >
          <img
            src={DOCTOR_PORTRAIT_SRC}
            alt="Dr. Almiro Moraes, cirurgião-dentista especialista em Ortodontia e Ortopedia Facial"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_13%] select-none"
          />
        </motion.div>

        {/* Subtle Edge Ambient Lighting (preserves natural skin tone completely) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 70% at 0% 85%, rgba(118, 188, 82, 0.14) 0%, transparent 48%), radial-gradient(85% 65% at 100% 82%, rgba(118, 188, 82, 0.12) 0%, transparent 46%)',
          }}
        />

        {/* Delicate Top Vignette for Editorial Framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#080808]/55 via-[#080808]/18 to-transparent"
        />

        {/* Cinematic Multi-Stop Bottom Gradient Transition (#080808 + #242424) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,8,0) 0%, rgba(20,20,20,0.42) 38%, rgba(20,20,20,0.82) 68%, rgba(8,8,8,0.97) 90%, #080808 100%)',
          }}
        />

        {/* Subtle Side Atmospheric Feathering on Larger Screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0"
          style={{
            boxShadow: 'inset 0 0 36px 8px rgba(8, 8, 8, 0.52)',
          }}
        />
      </div>

      {/* Professional Identification Integrated Seamlessly into the Fade */}
      <div className="relative z-10 -mt-14 px-5 pb-6 sm:px-7">
        {/* Subtle Glass Specular Micro-Highlight Line */}
        <motion.div
          initial={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3.5 h-[2px] w-12 origin-left rounded-full bg-gradient-to-r from-[#76BC52] via-[#76BC52]/85 to-transparent shadow-[0_0_14px_rgba(118,188,82,0.55)]"
        />

        <motion.h1
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[1.75rem] leading-[1.08] font-semibold tracking-[0.06em] text-[#F5F5F5] uppercase sm:text-[2rem]"
          style={{ textWrap: 'balance' }}
        >
          Dr. Almiro Moraes
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 text-[0.8125rem] font-semibold tracking-[0.14em] text-[#76BC52] uppercase sm:text-sm"
        >
          Ortodontia e Ortopedia Facial
        </motion.p>

        {/* Clean Unboxed Metadata with Typographic Separator */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8125rem] font-medium tracking-[0.02em] text-[#B3B3B3] tabular-nums"
        >
          <span>CRO-GO 3262</span>
          <span aria-hidden="true" className="text-[#76BC52]/75">
            ·
          </span>
          <span>Rio Verde – GO</span>
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-[40ch] text-[0.9375rem] leading-[1.6] font-light tracking-[0.01em] text-[#D8D8D8]"
        >
          Tecnologia, precisão e planejamento personalizado para transformar sorrisos.
        </motion.p>
      </div>
    </section>
  );
}
