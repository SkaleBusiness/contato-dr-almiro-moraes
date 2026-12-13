import { MotionConfig } from 'motion/react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HeroPortrait } from './components/HeroPortrait';
import { ActionCards } from './components/ActionCards';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full bg-[#080808] text-[#F5F5F5]">
        <AmbientBackdrop />

        {/* Centered Flagship Bio Stage (Full-bleed mobile, ~500px architectural column on desktop) */}
        <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[500px] flex-col md:py-8">
          <main className="relative flex w-full flex-1 flex-col justify-between overflow-hidden bg-gradient-to-b from-[#080808] via-[#101010] to-[#080808] md:rounded-[28px] md:border md:border-white/[0.08] md:shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95),0_0_80px_-30px_rgba(118,188,82,0.14)]">
            <div>
              <HeroPortrait />
              <ActionCards />
            </div>
            <ContactFooter />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
