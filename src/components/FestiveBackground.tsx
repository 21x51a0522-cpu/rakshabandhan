import React, { useMemo } from 'react';
import { MandalaWheel } from './RakhiDecorations';

export const FestiveBackground: React.FC = () => {
  // Generate stable random particles
  const particles = useMemo(() => {
    const symbols = ['🌸', '✨', '💖', '🌼', '✨', '💫', '🌺', '🏮', '✨', '💝'];
    return Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      symbol: symbols[i % symbols.length],
      left: `${(i * 4.3 + 3) % 96}%`,
      top: `${(i * 7.7 + 5) % 94}%`,
      duration: `${6 + (i % 7) * 2}s`,
      delay: `${(i % 5) * 1.2}s`,
      size: `${14 + (i % 4) * 6}px`,
      opacity: 0.15 + (i % 5) * 0.08,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Deep Festive Indian Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-950/60 via-[#190619] to-[#0d020d]" />

      {/* Warm Ambient Glow Spots */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-rose-600/15 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-3xl" />

      {/* Rotating Background Mandalas */}
      <div className="absolute -top-24 -right-24 animate-spin-slow">
        <MandalaWheel className="w-96 h-96 opacity-15" />
      </div>
      <div className="absolute -bottom-24 -left-24 animate-spin-slow" style={{ animationDirection: 'reverse' }}>
        <MandalaWheel className="w-80 h-80 opacity-10" />
      </div>

      {/* Subtle traditional marigold toran / garland border at top */}
      <div className="absolute top-0 left-0 right-0 h-3 flex justify-around opacity-40">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 rounded-full bg-gradient-to-b from-amber-400 to-amber-600 shadow-sm transform -translate-y-1/2"
            style={{
              transform: `translateY(${Math.sin(i * 0.8) * 4}px)`,
            }}
          />
        ))}
      </div>

      {/* Floating festive particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-float-slow transition-transform"
          style={{
            left: p.left,
            top: p.top,
            fontSize: p.size,
            opacity: p.opacity,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        >
          {p.symbol}
        </div>
      ))}
    </div>
  );
};
