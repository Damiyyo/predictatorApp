import { type ReactNode } from 'react';

interface GlassButtonProps {
  children: ReactNode;      // The text or icon inside the button
  onClick?: () => void;     // The function that runs when clicked
  active?: boolean;         // If true, the button glows neon
}

export const GlassButton = ({ 
  children, 
  onClick, 
  active = false 
}: GlassButtonProps) => {
  return (
    <button 
      onClick={onClick}
      className={`
        px-6 py-2.5 rounded-xl border transition-all duration-300 cursor-pointer font-medium
        ${active 
          ? 'bg-neon text-black border-neon shadow-[0_0_20px_rgba(204,255,0,0.4)]' 
          : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-white/30 hover:text-white'
        }
      `}
    >
      {children}
    </button>
  );
};