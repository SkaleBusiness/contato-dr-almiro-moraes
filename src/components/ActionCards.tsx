import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { GOOGLE_MAPS_URL, WHATSAPP_URL } from '../constants/links';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-6 w-6 text-[#76BC52]"
    >
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.57 20.15 9.12 19.75 7.85 19L7.55 18.82L4.43 19.64L5.26 16.6L5.06 16.29C4.24 14.98 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.68 12.05 3.68C14.25 3.68 16.32 4.54 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.05 20.15ZM16.57 14.01C16.32 13.89 15.11 13.29 14.88 13.21C14.65 13.13 14.49 13.09 14.32 13.34C14.16 13.59 13.68 14.15 13.53 14.32C13.39 14.48 13.24 14.5 13 14.38C12.75 14.26 11.95 13.99 11 13.15C10.26 12.49 9.76 11.68 9.62 11.43C9.47 11.18 9.6 11.05 9.73 10.92C9.84 10.81 9.98 10.63 10.1 10.49C10.22 10.34 10.26 10.24 10.35 10.07C10.43 9.91 10.39 9.76 10.33 9.64C10.27 9.51 9.77 8.3 9.57 7.8C9.37 7.32 9.16 7.38 9.01 7.38H8.53C8.36 7.38 8.09 7.44 7.87 7.69C7.64 7.94 7 8.54 7 9.75C7 10.97 7.89 12.14 8.01 12.31C8.14 12.47 9.76 14.98 12.25 16.05C12.84 16.31 13.31 16.46 13.67 16.58C14.27 16.77 14.81 16.74 15.24 16.68C15.72 16.61 16.71 16.08 16.92 15.5C17.13 14.92 17.13 14.43 17.07 14.32C17.01 14.22 16.82 14.13 16.57 14.01Z"
      />
    </svg>
  );
}

export function ActionCards() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-label="Ações principais" className="relative z-10 px-5 sm:px-7">
      <div className="flex flex-col gap-3.5">
        {/* Primary CTA — Green Liquid Glass (WhatsApp Scheduling) */}
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
          className="glass-green-liquid group relative flex min-h-[78px] w-full items-center gap-4 overflow-hidden rounded-[22px] px-4 py-4 focus-visible:ring-2 focus-visible:ring-[#76BC52] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] focus-visible:outline-none sm:px-5"
        >
          {/* Controlled Internal Green Radial Depth */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -left-10 h-32 w-48 rounded-full bg-[#76BC52]/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-75"
          />

          {/* Spaced Specular Shimmer Sweep */}
          <span
            aria-hidden="true"
            className="animate-liquid-shimmer pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />

          {/* Icon Emblem */}
          <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] border border-[#76BC52]/40 bg-gradient-to-br from-[#76BC52]/25 via-[#1C2A17]/75 to-[#141414]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_14px_rgba(118,188,82,0.2)] transition-transform duration-200 group-hover:scale-[1.04]">
            <WhatsAppIcon />
          </span>

          {/* Copy */}
          <span className="relative z-10 flex min-w-0 flex-1 flex-col text-left">
            <span className="font-display text-[1.0625rem] leading-tight font-semibold tracking-[-0.01em] text-white">
              Agende sua avaliação
            </span>
            <span className="mt-1 text-[0.8125rem] leading-snug font-normal text-[#E0E7DD]">
              Converse com nossa equipe pelo WhatsApp.
            </span>
          </span>

          {/* Directional Affordance */}
          <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#76BC52]/30 bg-[#76BC52]/15 text-[#76BC52] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#76BC52]/60 group-hover:bg-[#76BC52]/25 group-hover:text-white">
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </motion.a>

        {/* Secondary CTA — 3D Smoked Graphite Glass (Clinic Location) */}
        <motion.a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.64, ease: [0.16, 1, 0.3, 1] }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
          className="glass-smoked-graphite group relative flex min-h-[76px] w-full items-center gap-4 overflow-hidden rounded-[20px] px-4 py-4 focus-visible:ring-2 focus-visible:ring-[#76BC52] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] focus-visible:outline-none sm:px-5"
        >
          {/* Subtle Specular Edge Gleam */}
          <span
            aria-hidden="true"
            className="animate-border-gleam pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
          />

          {/* Minimalist Location Icon with Microinteraction */}
          <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] border border-white/[0.11] bg-gradient-to-br from-[#383838]/65 to-[#141414]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-200 group-hover:border-[#76BC52]/40">
            <MapPin
              strokeWidth={1.75}
              className="h-5 w-5 text-[#76BC52] transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-110"
            />
          </span>

          {/* Copy */}
          <span className="relative z-10 flex min-w-0 flex-1 flex-col text-left">
            <span className="font-display text-[1rem] leading-tight font-semibold tracking-[-0.01em] text-[#F5F5F5]">
              Localização da clínica
            </span>
            <span className="mt-1 text-[0.8125rem] leading-snug font-normal text-[#B3B3B3]">
              Veja como chegar à Accerti Odontologia.
            </span>
          </span>

          {/* Subtle Arrow */}
          <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-[#9A9A9A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#76BC52]/40 group-hover:text-[#76BC52]">
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
