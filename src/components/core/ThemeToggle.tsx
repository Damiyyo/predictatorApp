// src/components/core/ThemeToggle.tsx
import { useTheme } from '../../context/ThemeContextTemp';

export const ThemeToggle = () => {
  // We call it here! Now TS sees it is being "read"
  const { theme, toggleTheme } = useTheme(); 

  return (
    <button
      onClick={toggleTheme} // <--- Value is read here
      className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-neon transition-all"
    >
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  );
};