export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080808]"
    >
      {/* Multidimensional Deep Graphite Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 0%, #242424 0%, #141414 42%, #080808 82%)',
        }}
      />

      {/* Aurora Green Ambient Light — Upper Right Horizon */}
      <div
        className="animate-aurora-a absolute -top-24 -right-24 h-[380px] w-[380px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(118, 188, 82, 0.16) 0%, rgba(118, 188, 82, 0.04) 48%, transparent 72%)',
          filter: 'blur(64px)',
        }}
      />

      {/* Aurora Green Ambient Light — Mid Left Depth */}
      <div
        className="animate-aurora-b absolute top-[44%] -left-28 h-[340px] w-[340px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(118, 188, 82, 0.12) 0%, rgba(56, 56, 56, 0.14) 52%, transparent 75%)',
          filter: 'blur(72px)',
        }}
      />

      {/* Subtle Graphite Specular Rim — Lower Depth */}
      <div
        className="absolute -bottom-32 left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(56, 56, 56, 0.45) 0%, rgba(20, 20, 20, 0.18) 55%, transparent 78%)',
          filter: 'blur(56px)',
        }}
      />

      {/* Precision Architectural Vignette on Desktop */}
      <div
        className="hidden md:block absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 26%, rgba(8, 8, 8, 0.72) 78%, #080808 100%)',
        }}
      />
    </div>
  );
}
