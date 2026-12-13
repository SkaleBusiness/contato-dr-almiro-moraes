import { motion, useReducedMotion } from 'motion/react';
import { SKALE_INSTAGRAM_URL, SKALE_LOGO_SRC } from '../constants/links';

export function ContactFooter() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="relative z-10 mt-7 px-5 pb-safe-area sm:px-7">
      {/* Mandatory Institutional Signature Card — Skale Marketing */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
      >
        <a
          href={SKALE_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing — Acessar Instagram"
          className="glass-smoked-graphite group relative flex min-h-[84px] w-full flex-row items-center justify-between gap-3.5 overflow-hidden rounded-[22px] px-5 py-4 transition-transform duration-150 active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-[#76BC52] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] focus-visible:outline-none sm:gap-5 sm:px-6 sm:py-5"
        >
          {/* Subtle Luminous Border Gleam */}
          <span
            aria-hidden="true"
            className="animate-border-gleam pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/[0.09] to-transparent"
          />

          {/* Top Edge Specular Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {/* Left Side: Exact Institutional Copy */}
          <div className="relative z-10 flex flex-1 items-center text-left">
            <p className="text-[0.8125rem] leading-[1.45] font-medium tracking-[0.01em] text-[#E6E6E6] sm:text-[0.875rem]">
              Gestão de Tráfego Pago e Marketing por
            </p>
          </div>

          {/* Center: 1px Translucent Vertical Divider */}
          <div
            aria-hidden="true"
            className="relative z-10 h-11 w-px shrink-0 bg-gradient-to-b from-transparent via-white/25 to-transparent shadow-[0_0_8px_rgba(255,255,255,0.14)]"
          />

          {/* Right Side: Official Skale Logo (~45% internal width, original colors preserved) */}
          <div className="relative z-10 flex w-[45%] shrink-0 items-center justify-center pl-1">
            <img
              src={SKALE_LOGO_SRC}
              alt="Skale Marketing"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="h-auto max-h-14 w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </div>
        </a>
      </motion.div>
    </footer>
  );
}
