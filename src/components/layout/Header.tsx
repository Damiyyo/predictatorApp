import { useState } from 'react';
import { GlassButton } from '../core/GlassButton';

interface HeaderProps {
  viewMode: 'matches' | 'leagues';
  setViewMode: (mode: 'matches' | 'leagues') => void;
}

export const Header = ({ viewMode, setViewMode }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNav = (mode: 'matches' | 'leagues') => {
    setViewMode(mode);
    setIsMenuOpen(false);
  };

  return (
    <header className="p-6 border-b border-white/5 flex justify-between items-center sticky top-0 bg-black/80 backdrop-blur-md z-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-neon rounded-lg flex items-center justify-center text-black font-black">F</div>
        <h1 className="text-2xl font-black italic tracking-tighter text-white">
          FOOTBALL<span className="text-neon">PREDICT</span>
        </h1>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-2">
        <GlassButton active={viewMode === 'matches'} onClick={() => setViewMode('matches')}>
          MATCHES
        </GlassButton>
        <GlassButton active={viewMode === 'leagues'} onClick={() => setViewMode('leagues')}>
          LEAGUES
        </GlassButton>
      </div>

      {/* Mobile Hamburger Button */}
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden p-2 text-neon"
      >
        {isMenuOpen ? (
          <span className="text-3xl leading-none">✕</span>
        ) : (
          <div className="space-y-1.5">
            <div className="w-6 h-0.5 bg-neon"></div>
            <div className="w-6 h-0.5 bg-neon"></div>
            <div className="w-4 h-0.5 bg-neon ml-auto"></div>
          </div>
        )}
      </button>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-[81px] bg-black/95 backdrop-blur-xl z-40 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
           <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold mb-2">Navigation</p>
           <GlassButton active={viewMode === 'matches'} onClick={() => handleNav('matches')}>
             VIEW ALL MATCHES
           </GlassButton>
           <GlassButton active={viewMode === 'leagues'} onClick={() => handleNav('leagues')}>
             BROWSE LEAGUES
           </GlassButton>
        </div>
      )}
    </header>
  );
};