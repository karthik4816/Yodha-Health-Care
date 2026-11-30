import React from 'react';
import { useApp } from '../../context/AppContext';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = true,
  className = ''
}) => {
  const { setActiveView } = useApp();

  const containerSizes = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16'
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  return (
    <div
      onClick={() => setActiveView('home')}
      className={`flex items-center gap-3 cursor-pointer group select-none ${className}`}
    >
      {/* Logo Image Container with premium glow effect */}
      <div className={`relative ${containerSizes[size]} shrink-0`}>
        {/* Animated glow halo */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-vital-pink/40 via-royal-500/30 to-cyan-glow/30 blur-md group-hover:blur-xl transition-all duration-500 opacity-70 group-hover:opacity-100" />
        {/* Image wrapper with premium border */}
        <div className="relative w-full h-full rounded-2xl overflow-hidden border border-royal-500/40 group-hover:border-cyan-glow/70 shadow-lg shadow-royal-900/50 transition-all duration-300 bg-white">
          <img
            src="/yodha-logo.jpg"
            alt="Yodha Health Care Logo"
            className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col leading-tight">
        <div className="flex items-baseline gap-1.5">
          <span className={`font-extrabold tracking-tight ${titleSizes[size]} text-white group-hover:text-cyan-glow transition-colors duration-300 font-heading`}>
            YODHA
          </span>
          <span className={`font-light tracking-wider ${titleSizes[size]} text-cyan-glow group-hover:text-vital-pink transition-colors duration-300`}>
            HEALTH CARE
          </span>
        </div>
        {showTagline && (
          <span className="text-[10px] tracking-[0.15em] font-semibold text-slate-400 group-hover:text-champagne/80 transition-colors duration-300 uppercase mt-0.5">
            Your Health. Our Mission.
          </span>
        )}
      </div>
    </div>
  );
};
