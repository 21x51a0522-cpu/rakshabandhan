import React from 'react';

export const GlowingDiya: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <div className={`relative inline-flex items-center justify-center ${className}`}>
    {/* Flame Glow */}
    <div className="absolute -top-3 w-4 h-6 bg-gradient-to-t from-amber-500 via-yellow-300 to-white rounded-full blur-[2px] animate-pulse" />
    <div className="absolute -top-4 w-6 h-8 bg-amber-400/30 rounded-full blur-md animate-pulse" />
    {/* Diya Clay Base */}
    <svg viewBox="0 0 100 60" className="w-full h-full drop-shadow-md">
      <path
        d="M 10 30 Q 50 65 90 30 Q 95 20 85 20 Q 50 35 15 20 Q 5 20 10 30 Z"
        fill="url(#diyaGoldGradient)"
      />
      <ellipse cx="50" cy="22" rx="35" ry="8" fill="#78350f" />
      <ellipse cx="50" cy="21" rx="32" ry="6" fill="#f59e0b" opacity="0.8" />
      <defs>
        <linearGradient id="diyaGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

export const TraditionalRakhi: React.FC<{ className?: string; size?: number }> = ({ className = "", size = 64 }) => (
  <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
    {/* Silk Threads extending on sides */}
    <div className="absolute left-[-24px] right-[-24px] h-[3px] bg-gradient-to-r from-transparent via-rose-500 to-amber-400 top-1/2 -translate-y-1/2 shadow-sm pointer-events-none" />
    
    {/* Rakhi Centerpiece */}
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg relative z-10">
      {/* Outer Petals */}
      <g transform="translate(50, 50)">
        {[...Array(12)].map((_, i) => (
          <circle
            key={i}
            cx="0"
            cy="-36"
            r="6"
            fill="#e11d48"
            stroke="#fbbf24"
            strokeWidth="1.5"
            transform={`rotate(${i * 30})`}
          />
        ))}
      </g>

      {/* Gold Ring */}
      <circle cx="50" cy="50" r="30" fill="url(#rakhiGoldGrad)" stroke="#f59e0b" strokeWidth="2" />

      {/* Inner Floral Pattern */}
      <g transform="translate(50, 50)">
        {[...Array(8)].map((_, i) => (
          <path
            key={i}
            d="M 0 0 Q 8 -18 0 -22 Q -8 -18 0 0 Z"
            fill="#be123c"
            stroke="#fef08a"
            strokeWidth="1"
            transform={`rotate(${i * 45})`}
          />
        ))}
      </g>

      {/* Center Gem */}
      <circle cx="50" cy="50" r="10" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
      <circle cx="47" cy="47" r="3" fill="#ffffff" opacity="0.9" />

      <defs>
        <linearGradient id="rakhiGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

export const MandalaWheel: React.FC<{ className?: string }> = ({ className = "w-48 h-48 opacity-10" }) => (
  <svg viewBox="0 0 200 200" className={`pointer-events-none ${className}`}>
    <g transform="translate(100, 100)">
      <circle cx="0" cy="0" r="90" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="0" cy="0" r="75" fill="none" stroke="#f43f5e" strokeWidth="1" />
      <circle cx="0" cy="0" r="50" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
      {[...Array(16)].map((_, i) => (
        <g key={i} transform={`rotate(${i * 22.5})`}>
          <path d="M 0 -50 Q 12 -70 0 -90 Q -12 -70 0 -50 Z" fill="none" stroke="#fbbf24" strokeWidth="1" />
          <circle cx="0" cy="-65" r="3" fill="#f43f5e" />
        </g>
      ))}
      <circle cx="0" cy="0" r="20" fill="none" stroke="#fbbf24" strokeWidth="2" />
    </g>
  </svg>
);
